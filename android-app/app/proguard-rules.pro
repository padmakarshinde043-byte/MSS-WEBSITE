# Keep Android WebView JavaScript bridge methods
-keepclassmembers class in.marathasevasangh.app.MainActivity$MssAndroidBridge {
    @android.webkit.JavascriptInterface <methods>;
}
-keepattributes JavascriptInterface
-keepattributes *Annotation*
