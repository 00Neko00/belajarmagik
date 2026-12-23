package com.belajarmagik.app;

import android.os.Build;
import android.os.Bundle;
import android.view.ViewGroup;
import android.webkit.WebView;

import androidx.activity.OnBackPressedCallback;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.BridgeActivity;

/** Membuka laman BelajarMagik. Bantuan untuk perkara yang tiada dalam WebView ada dalam ApkPlugin. */
public class MainActivity extends BridgeActivity {

    /** Benar semasa permainan MateMagik memenuhi skrin (lihat ApkPlugin.setLandscape). */
    boolean fullScreen = false;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(ApkPlugin.class); // mesti sebelum super.onCreate, yang terus membuka laman
        super.onCreate(savedInstanceState);
        WebView web = getBridge().getWebView();

        // Laman berada di bawah bar status dan di atas bar navigasi atau papan kekunci (Android 15 melukis hingga ke tepi skrin).
        getWindow().getDecorView().setBackgroundColor(0xFFFFFFFF);
        WindowInsetsControllerCompat bars = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        bars.setAppearanceLightStatusBars(true);
        bars.setAppearanceLightNavigationBars(true);
        getWindow().setStatusBarColor(0xFFFFFFFF);
        // Sebelum Android 8 ikon navigasi sentiasa putih, jadi barnya dibiarkan gelap.
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) getWindow().setNavigationBarColor(0xFFFFFFFF);
        ViewCompat.setOnApplyWindowInsetsListener(web, (v, insets) -> {
            Insets edge = insets.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout());
            Insets keyboard = insets.getInsets(WindowInsetsCompat.Type.ime());
            ViewGroup.MarginLayoutParams lp = (ViewGroup.MarginLayoutParams) v.getLayoutParams();
            lp.topMargin = fullScreen ? 0 : edge.top;
            lp.leftMargin = fullScreen ? 0 : edge.left;
            lp.rightMargin = fullScreen ? 0 : edge.right;
            lp.bottomMargin = fullScreen ? keyboard.bottom : Math.max(edge.bottom, keyboard.bottom);
            v.setLayoutParams(lp);
            return WindowInsetsCompat.CONSUMED;
        });
        ViewCompat.requestApplyInsets(web);

        // Butang kembali: halaman sebelumnya. Di halaman pertama, app diletakkan di latar belakang.
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (web.canGoBack()) web.goBack();
                else moveTaskToBack(true);
            }
        });
    }
}
