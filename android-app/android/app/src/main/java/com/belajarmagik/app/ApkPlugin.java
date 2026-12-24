package com.belajarmagik.app;

import android.content.ContentValues;
import android.content.Context;
import android.content.pm.ActivityInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.CancellationSignal;
import android.os.Environment;
import android.os.ParcelFileDescriptor;
import android.print.PageRange;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.provider.MediaStore;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.util.Base64;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.widget.Toast;

import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.webkit.WebViewCompat;
import androidx.webkit.WebViewFeature;

import com.getcapacitor.Logger;
import com.getcapacitor.Plugin;
import com.getcapacitor.annotation.CapacitorPlugin;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.Locale;
import java.util.Set;

/**
 * WebView Android tiada suara bacaan (speechSynthesis), window.print() dan muat turun fail.
 * res/raw/apk.js memberi laman ketiga-tiganya dengan cara biasa pelayar, melalui kaedah dalam kelas Js.
 */
@CapacitorPlugin(name = "Apk")
public class ApkPlugin extends Plugin {

    private static final String ORIGIN = "https://00neko00.github.io";
    private TextToSpeech tts;
    private volatile boolean ttsReady = false;

    @Override
    public void load() {
        WebView web = getBridge().getWebView();
        web.addJavascriptInterface(new Js(), "BMApkNative");
        if (WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT)) {
            WebViewCompat.addDocumentStartJavaScript(web, readScript(), Collections.singleton(ORIGIN));
        }
        tts = new TextToSpeech(getContext(), (status) -> {
            if (status != TextToSpeech.SUCCESS) return;
            tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String id) { emit("start", id); }
                @Override public void onDone(String id) { emit("end", id); }
                @Override public void onError(String id) { emit("error", id); }
                @Override public void onError(String id, int code) { emit("error", id); }
            });
            ttsReady = true;
            emit("voices", "");
        });
    }

    @Override
    protected void handleOnPause() {
        if (ttsReady) tts.stop();
    }

    @Override
    protected void handleOnDestroy() {
        if (tts != null) tts.shutdown();
    }

    /** Hantar peristiwa kepada apk.js. */
    private void emit(String event, String id) {
        getActivity().runOnUiThread(() -> getBridge().getWebView().evaluateJavascript(
                "window.__bmApk && window.__bmApk(" + JSONObject.quote(event) + "," + JSONObject.quote(id) + ")", null));
    }

    private String readScript() {
        try (InputStream in = getContext().getResources().openRawResource(R.raw.apk)) {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            int n;
            while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
            return new String(out.toByteArray(), StandardCharsets.UTF_8);
        } catch (Exception e) {
            Logger.error("apk.js", e);
            return "";
        }
    }

    private void toast(String text) {
        getActivity().runOnUiThread(() -> Toast.makeText(getContext(), text, Toast.LENGTH_LONG).show());
    }

    /** window.BMApkNative dalam laman. */
    public class Js {

        /** Suara yang dipasang pada telefon: [{name, lang, local}]. Kosong sehingga enjin suara sedia. */
        @JavascriptInterface
        public String voices() {
            JSONArray out = new JSONArray();
            if (!ttsReady) return out.toString();
            try {
                for (Voice v : tts.getVoices()) {
                    Set<String> features = v.getFeatures();
                    if (features != null && features.contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                    out.put(new JSONObject()
                            .put("name", v.getName())
                            .put("lang", v.getLocale().toLanguageTag())
                            .put("local", !v.isNetworkConnectionRequired()));
                }
            } catch (Exception e) {
                Logger.error("voices", e); // sesetengah enjin suara memulangkan null
            }
            return out.toString();
        }

        @JavascriptInterface
        public boolean speak(String id, String text, String voice, String lang, float rate, float pitch, float volume) {
            if (!ttsReady) return false;
            try {
                Voice chosen = null;
                if (!voice.isEmpty()) for (Voice v : tts.getVoices()) if (v.getName().equals(voice)) { chosen = v; break; }
                if (chosen != null) tts.setVoice(chosen);
                else if (!lang.isEmpty() && tts.setLanguage(Locale.forLanguageTag(lang)) < TextToSpeech.LANG_AVAILABLE) return false;
                tts.setSpeechRate(rate);
                tts.setPitch(pitch);
                Bundle params = new Bundle();
                params.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, volume);
                return tts.speak(text, TextToSpeech.QUEUE_FLUSH, params, id) == TextToSpeech.SUCCESS;
            } catch (Exception e) {
                Logger.error("speak", e);
                return false;
            }
        }

        @JavascriptInterface
        public void stopSpeaking() {
            if (ttsReady) tts.stop();
        }

        /** Dialog cetak Android, termasuk "Simpan sebagai PDF". */
        @JavascriptInterface
        public void print(String title) {
            getActivity().runOnUiThread(() -> {
                String job = title == null || title.isEmpty() ? "BelajarMagik" : title;
                PrintManager pm = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
                PrintDocumentAdapter page = getBridge().getWebView().createPrintDocumentAdapter(job);
                pm.print(job, new NotifyingAdapter(page), new PrintAttributes.Builder()
                        .setMediaSize(PrintAttributes.MediaSize.ISO_A4).build());
            });
        }

        /** Simpan fail ke dalam folder Downloads. */
        @JavascriptInterface
        public boolean saveFile(String name, String mime, String base64) {
            String safe = name.replaceAll("[\\\\/:*?\"<>|\\p{Cntrl}]", "-");
            try {
                byte[] bytes = Base64.decode(base64, Base64.DEFAULT);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentValues v = new ContentValues();
                    v.put(MediaStore.Downloads.DISPLAY_NAME, safe);
                    v.put(MediaStore.Downloads.MIME_TYPE, mime);
                    v.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                    Uri uri = getContext().getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
                    if (uri == null) throw new IllegalStateException("MediaStore");
                    try (OutputStream os = getContext().getContentResolver().openOutputStream(uri)) { os.write(bytes); }
                    toast("Disimpan dalam Downloads: " + safe);
                } else { // Android 9 ke bawah: folder app sendiri, tanpa perlu kebenaran storan
                    File file = new File(getContext().getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS), safe);
                    try (FileOutputStream fos = new FileOutputStream(file)) { fos.write(bytes); }
                    toast("Disimpan: " + file.getPath());
                }
                return true;
            } catch (Exception e) {
                Logger.error("saveFile", e);
                toast("Fail tidak dapat disimpan: " + safe);
                return false;
            }
        }

        /** Permainan MateMagik: telefon diputar melintang dan bar sistem disembunyikan. Tablet kekal mengikut putaran biasa. */
        @JavascriptInterface
        public void setLandscape(boolean on) {
            getActivity().runOnUiThread(() -> {
                MainActivity act = (MainActivity) getActivity();
                boolean land = on && act.getResources().getConfiguration().smallestScreenWidthDp < 600;
                if (land == act.fullScreen) return; // tiada perubahan: jangan susun semula tetingkap, kerana skrin boleh berkelip
                act.setRequestedOrientation(land ? ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE : ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
                WindowInsetsControllerCompat bars = WindowCompat.getInsetsController(act.getWindow(), act.getWindow().getDecorView());
                bars.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                if (land) bars.hide(WindowInsetsCompat.Type.systemBars());
                else bars.show(WindowInsetsCompat.Type.systemBars());
                act.fullScreen = land;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                    WindowManager.LayoutParams lp = act.getWindow().getAttributes();
                    lp.layoutInDisplayCutoutMode = land
                            ? WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
                            : WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_DEFAULT;
                    act.getWindow().setAttributes(lp);
                }
                ViewCompat.requestApplyInsets(getBridge().getWebView());
            });
        }
    }

    /** Memberitahu laman apabila dialog cetak ditutup, supaya paparan cetakan tidak dibuang terlalu awal. */
    private class NotifyingAdapter extends PrintDocumentAdapter {
        private final PrintDocumentAdapter page;

        NotifyingAdapter(PrintDocumentAdapter page) { this.page = page; }

        @Override public void onStart() { page.onStart(); }

        @Override public void onLayout(PrintAttributes before, PrintAttributes after, CancellationSignal cancel, LayoutResultCallback done, Bundle extras) {
            page.onLayout(before, after, cancel, done, extras);
        }

        @Override public void onWrite(PageRange[] pages, ParcelFileDescriptor to, CancellationSignal cancel, WriteResultCallback done) {
            page.onWrite(pages, to, cancel, done);
        }

        @Override public void onFinish() {
            page.onFinish();
            emit("printed", "");
        }
    }
}
