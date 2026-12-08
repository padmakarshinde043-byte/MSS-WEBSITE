package `in`.marathasevasangh.app

import android.annotation.SuppressLint
import android.app.Activity
import android.app.DownloadManager
import android.content.ActivityNotFoundException
import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.provider.MediaStore
import android.util.Base64
import android.view.View
import android.webkit.CookieManager
import android.webkit.JavascriptInterface
import android.webkit.URLUtil
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.LinearLayout
import android.widget.ProgressBar
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.browser.customtabs.CustomTabColorSchemeParams
import androidx.browser.customtabs.CustomTabsIntent
import androidx.core.content.ContextCompat
import androidx.core.content.FileProvider
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.swiperefreshlayout.widget.SwipeRefreshLayout
import com.google.android.material.button.MaterialButton
import java.io.File
import java.io.FileOutputStream

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private lateinit var swipeRefresh: SwipeRefreshLayout
    private lateinit var progressBar: ProgressBar
    private lateinit var offlineOverlay: LinearLayout

    private var filePathCallback: ValueCallback<Array<Uri>>? = null
    private var lastBackPressedAt: Long = 0L
    private var hasLoadError = false

    private val allowedInAppHosts = setOf(
        "marathasewasangh.org",
        "www.marathasewasangh.org",
        "padmakarshinde043-byte.github.io",
        "marathasevasangh.in",
        "www.marathasevasangh.in",
        "checkout.razorpay.com",
        "api.razorpay.com"
    )

    private val fileChooserLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { result ->
        val callback = filePathCallback
        filePathCallback = null
        if (callback == null) return@registerForActivityResult

        if (result.resultCode == Activity.RESULT_OK) {
            val data = result.data
            val clipData = data?.clipData
            val uris = when {
                clipData != null && clipData.itemCount > 0 -> {
                    Array(clipData.itemCount) { i -> clipData.getItemAt(i).uri }
                }
                data?.data != null -> arrayOf(data.data!!)
                else -> null
            }
            callback.onReceiveValue(uris)
        } else {
            callback.onReceiveValue(null)
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        val rootContainer = findViewById<View>(R.id.rootContainer)
        ViewCompat.setOnApplyWindowInsetsListener(rootContainer) { view, insets ->
            val bars = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.ime())
            view.setPadding(bars.left, bars.top, bars.right, bars.bottom)
            insets
        }

        webView = findViewById(R.id.webView)
        swipeRefresh = findViewById(R.id.swipeRefresh)
        progressBar = findViewById(R.id.progressBar)
        offlineOverlay = findViewById(R.id.offlineOverlay)
        val retryButton = findViewById<MaterialButton>(R.id.retryButton)

        swipeRefresh.setColorSchemeColors(
            ContextCompat.getColor(this, R.color.royal_maroon),
            ContextCompat.getColor(this, R.color.royal_terracotta),
            ContextCompat.getColor(this, R.color.antique_gold)
        )
        swipeRefresh.setProgressBackgroundColorSchemeColor(
            ContextCompat.getColor(this, R.color.royal_ivory)
        )
        swipeRefresh.setOnRefreshListener {
            if (isNetworkAvailable()) {
                hasLoadError = false
                offlineOverlay.visibility = View.GONE
                webView.reload()
            } else {
                swipeRefresh.isRefreshing = false
                showOfflineState()
            }
        }

        retryButton.setOnClickListener {
            if (isNetworkAvailable()) {
                hasLoadError = false
                offlineOverlay.visibility = View.GONE
                val target = webView.url?.takeIf { it.startsWith("https://") } ?: BuildConfig.SITE_URL
                webView.loadUrl(target)
            } else {
                Toast.makeText(this, getString(R.string.offline_title), Toast.LENGTH_SHORT).show()
            }
        }

        configureWebView()
        setupBackPressHandling()

        val launchUrl = resolveInitialUrl(intent)
        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState)
        } else if (isNetworkAvailable()) {
            webView.loadUrl(launchUrl)
        } else {
            showOfflineState()
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        val deepLinkUrl = resolveInitialUrl(intent)
        if (deepLinkUrl.isNotBlank() && isNetworkAvailable()) {
            offlineOverlay.visibility = View.GONE
            webView.loadUrl(deepLinkUrl)
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        webView.saveState(outState)
    }

    private fun resolveInitialUrl(intent: Intent?): String {
        val dataUri = intent?.data
        if (dataUri != null && dataUri.scheme == "https" && dataUri.host in allowedInAppHosts) {
            return dataUri.toString()
        }
        return BuildConfig.SITE_URL
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun configureWebView() {
        val settings = webView.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.databaseEnabled = true
        settings.allowFileAccess = false
        settings.allowContentAccess = true
        settings.loadsImagesAutomatically = true
        settings.mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
        settings.cacheMode = WebSettings.LOAD_DEFAULT
        settings.useWideViewPort = true
        settings.loadWithOverviewMode = true
        settings.setSupportZoom(false)
        settings.builtInZoomControls = false
        settings.displayZoomControls = false
        settings.mediaPlaybackRequiresUserGesture = false
        settings.javaScriptCanOpenWindowsAutomatically = true
        settings.userAgentString = "${settings.userAgentString} MarathaSevaSanghApp/1.0"

        CookieManager.getInstance().setAcceptCookie(true)
        CookieManager.getInstance().setAcceptThirdPartyCookies(webView, true)

        webView.addJavascriptInterface(MssAndroidBridge(), "MssAndroidBridge")

        // Enable pull-to-refresh only when scrolled cleanly to the top
        webView.setOnScrollChangeListener { _, _, scrollY, _, _ ->
            swipeRefresh.isEnabled = scrollY == 0
        }

        webView.setDownloadListener { url, userAgent, contentDisposition, mimeType, _ ->
            handleDownload(url, userAgent, contentDisposition, mimeType)
        }

        webView.webChromeClient = object : WebChromeClient() {
            override fun onProgressChanged(view: WebView?, newProgress: Int) {
                if (newProgress in 1..99) {
                    progressBar.visibility = View.VISIBLE
                    progressBar.progress = newProgress
                } else {
                    progressBar.visibility = View.GONE
                }
            }

            override fun onShowFileChooser(
                webView: WebView?,
                filePathCallback: ValueCallback<Array<Uri>>?,
                fileChooserParams: FileChooserParams?
            ): Boolean {
                this@MainActivity.filePathCallback?.onReceiveValue(null)
                this@MainActivity.filePathCallback = filePathCallback

                return try {
                    val intent = fileChooserParams?.createIntent() ?: Intent(Intent.ACTION_GET_CONTENT).apply {
                        addCategory(Intent.CATEGORY_OPENABLE)
                        type = "*/*"
                    }
                    fileChooserLauncher.launch(intent)
                    true
                } catch (_: ActivityNotFoundException) {
                    this@MainActivity.filePathCallback = null
                    false
                }
            }
        }

        webView.webViewClient = object : WebViewClient() {
            override fun onPageStarted(view: WebView?, url: String?, favicon: Bitmap?) {
                hasLoadError = false
                progressBar.visibility = View.VISIBLE
            }

            override fun onPageFinished(view: WebView?, url: String?) {
                swipeRefresh.isRefreshing = false
                progressBar.visibility = View.GONE
                if (!hasLoadError) {
                    offlineOverlay.visibility = View.GONE
                }
                injectBlobDownloadInterceptor()
            }

            override fun onReceivedError(
                view: WebView?,
                request: WebResourceRequest?,
                error: WebResourceError?
            ) {
                if (request?.isForMainFrame == true) {
                    hasLoadError = true
                    swipeRefresh.isRefreshing = false
                    progressBar.visibility = View.GONE
                    showOfflineState()
                }
            }

            override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                val uri = request?.url ?: return false
                val scheme = uri.scheme?.lowercase() ?: return false

                // Native phone, email, SMS, WhatsApp, UPI payment intents
                if (scheme in setOf("tel", "mailto", "sms", "whatsapp", "upi", "intent")) {
                    openExternalIntent(uri)
                    return true
                }

                if (scheme == "http" || scheme == "https") {
                    val host = uri.host?.lowercase() ?: ""
                    if (host in allowedInAppHosts) {
                        return false
                    }
                    openInCustomTab(uri)
                    return true
                }

                return false
            }
        }
    }

    private fun setupBackPressHandling() {
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (webView.canGoBack() && offlineOverlay.visibility != View.VISIBLE) {
                    webView.goBack()
                } else {
                    val now = System.currentTimeMillis()
                    if (now - lastBackPressedAt < 2000L) {
                        finish()
                    } else {
                        lastBackPressedAt = now
                        Toast.makeText(
                            this@MainActivity,
                            getString(R.string.press_back_again),
                            Toast.LENGTH_SHORT
                        ).show()
                    }
                }
            }
        })
    }

    private fun injectBlobDownloadInterceptor() {
        val script = """
            (function() {
              if (window.__mssBlobHooked) return;
              window.__mssBlobHooked = true;
              const origClick = HTMLAnchorElement.prototype.click;
              HTMLAnchorElement.prototype.click = function() {
                try {
                  if (this.href && (this.href.startsWith('blob:') || this.href.startsWith('data:'))) {
                    const fileName = this.download || 'maratha-seva-sangh-document.pdf';
                    fetch(this.href)
                      .then(r => r.blob())
                      .then(blob => {
                        const reader = new FileReader();
                        reader.onloadend = function() {
                          if (typeof reader.result === 'string' && window.MssAndroidBridge) {
                            window.MssAndroidBridge.saveBase64File(reader.result, fileName, blob.type || 'application/pdf');
                          }
                        };
                        reader.readAsDataURL(blob);
                      });
                    return;
                  }
                } catch (e) {}
                return origClick.apply(this, arguments);
              };
            })();
        """.trimIndent()
        webView.evaluateJavascript(script, null)
    }

    private fun handleDownload(
        url: String,
        userAgent: String,
        contentDisposition: String,
        mimeType: String
    ) {
        if (url.startsWith("data:") || url.startsWith("blob:")) {
            val fileName = URLUtil.guessFileName(url, contentDisposition, mimeType)
            if (url.startsWith("data:")) {
                saveDataUriToDownloads(url, fileName, mimeType)
            } else {
                val js = """
                    fetch('$url').then(r => r.blob()).then(blob => {
                      const reader = new FileReader();
                      reader.onloadend = function() {
                        if (typeof reader.result === 'string' && window.MssAndroidBridge) {
                          window.MssAndroidBridge.saveBase64File(reader.result, '$fileName', blob.type || '$mimeType');
                        }
                      };
                      reader.readAsDataURL(blob);
                    });
                """.trimIndent()
                webView.evaluateJavascript(js, null)
            }
            return
        }

        try {
            val request = DownloadManager.Request(Uri.parse(url))
            val fileName = URLUtil.guessFileName(url, contentDisposition, mimeType)
            request.setMimeType(mimeType)
            request.addRequestHeader("User-Agent", userAgent)
            CookieManager.getInstance().getCookie(url)?.let { cookie ->
                request.addRequestHeader("Cookie", cookie)
            }
            request.setTitle(fileName)
            request.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
            request.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, fileName)
            val dm = getSystemService(Context.DOWNLOAD_SERVICE) as DownloadManager
            dm.enqueue(request)
            Toast.makeText(this, getString(R.string.download_started), Toast.LENGTH_SHORT).show()
        } catch (_: Exception) {
            openInCustomTab(Uri.parse(url))
        }
    }

    private fun saveDataUriToDownloads(dataUri: String, rawFileName: String, rawMimeType: String) {
        try {
            val base64Part = dataUri.substringAfter("base64,", "")
            if (base64Part.isBlank()) {
                Toast.makeText(this, getString(R.string.download_failed), Toast.LENGTH_SHORT).show()
                return
            }
            val bytes = Base64.decode(base64Part, Base64.DEFAULT)
            val safeFileName = rawFileName.replace(Regex("[^a-zA-Z0-9._-]"), "_")
                .ifBlank { "maratha-seva-sangh-${System.currentTimeMillis()}.pdf" }
            val mimeType = rawMimeType.ifBlank { "application/pdf" }

            var savedUri: Uri? = null
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                val values = ContentValues().apply {
                    put(MediaStore.Downloads.DISPLAY_NAME, safeFileName)
                    put(MediaStore.Downloads.MIME_TYPE, mimeType)
                    put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS)
                }
                val uri = contentResolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values)
                if (uri != null) {
                    contentResolver.openOutputStream(uri)?.use { it.write(bytes) }
                    savedUri = uri
                }
            } else {
                val dir = File(cacheDir, "downloads").apply { mkdirs() }
                val file = File(dir, safeFileName)
                FileOutputStream(file).use { it.write(bytes) }
                savedUri = FileProvider.getUriForFile(this, "${BuildConfig.APPLICATION_ID}.fileprovider", file)
            }

            Toast.makeText(this, getString(R.string.download_saved), Toast.LENGTH_LONG).show()
            if (savedUri != null) {
                val openIntent = Intent(Intent.ACTION_VIEW).apply {
                    setDataAndType(savedUri, mimeType)
                    addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                }
                try {
                    startActivity(openIntent)
                } catch (_: ActivityNotFoundException) {
                    // Saved to Downloads even if no viewer app is installed
                }
            }
        } catch (_: Exception) {
            Toast.makeText(this, getString(R.string.download_failed), Toast.LENGTH_SHORT).show()
        }
    }

    private fun openExternalIntent(uri: Uri) {
        try {
            val intent = if (uri.scheme.equals("intent", ignoreCase = true)) {
                Intent.parseUri(uri.toString(), Intent.URI_INTENT_SCHEME)
            } else {
                Intent(Intent.ACTION_VIEW, uri)
            }
            startActivity(intent)
        } catch (_: Exception) {
            // Ignore if target app is unavailable
        }
    }

    private fun openInCustomTab(uri: Uri) {
        try {
            val colorParams = CustomTabColorSchemeParams.Builder()
                .setToolbarColor(ContextCompat.getColor(this, R.color.royal_maroon))
                .build()
            val customTabsIntent = CustomTabsIntent.Builder()
                .setDefaultColorSchemeParams(colorParams)
                .setShowTitle(true)
                .build()
            customTabsIntent.launchUrl(this, uri)
        } catch (_: Exception) {
            openExternalIntent(uri)
        }
    }

    private fun showOfflineState() {
        offlineOverlay.visibility = View.VISIBLE
    }

    private fun isNetworkAvailable(): Boolean {
        val cm = getSystemService(Context.CONNECTIVITY_SERVICE) as ConnectivityManager
        val activeNetwork = cm.activeNetwork ?: return false
        val caps = cm.getNetworkCapabilities(activeNetwork) ?: return false
        return caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
    }

    inner class MssAndroidBridge {
        @JavascriptInterface
        fun saveBase64File(dataUri: String, fileName: String, mimeType: String) {
            runOnUiThread {
                saveDataUriToDownloads(dataUri, fileName, mimeType)
            }
        }
    }
}
