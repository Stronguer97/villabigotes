package com.stronguer97.villabigotes;

import android.content.Intent;
import android.net.Uri;
import android.provider.Settings;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/** Descarga la APK nueva de las versiones de GitHub y abre el instalador de Android. */
@CapacitorPlugin(name = "Updater")
public class UpdaterPlugin extends Plugin {

    /** Solo se aceptan descargas de este repositorio. */
    private static final String SOURCE = "https://github.com/Stronguer97/villabigotes/releases/download/";

    private volatile boolean working = false;

    @PluginMethod
    public void canInstall(PluginCall call) {
        JSObject result = new JSObject();
        result.put("ok", getContext().getPackageManager().canRequestPackageInstalls());
        call.resolve(result);
    }

    @PluginMethod
    public void openSettings(PluginCall call) {
        Intent intent = new Intent(
            Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
            Uri.parse("package:" + getContext().getPackageName())
        );
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        getContext().startActivity(intent);
        call.resolve();
    }

    @PluginMethod
    public void install(PluginCall call) {
        String url = call.getString("url", "");
        if (url == null || !url.startsWith(SOURCE) || url.contains("..")) {
            call.reject("Origen no permitido");
            return;
        }
        if (working) {
            call.reject("Ya hay una descarga en marcha");
            return;
        }
        working = true;
        new Thread(() -> {
            try {
                File apk = download(url);
                Uri uri = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", apk);
                Intent intent = new Intent(Intent.ACTION_VIEW);
                intent.setDataAndType(uri, "application/vnd.android.package-archive");
                intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                getContext().startActivity(intent);
                call.resolve();
            } catch (Exception e) {
                call.reject("No se ha podido actualizar", e);
            } finally {
                working = false;
            }
        }).start();
    }

    private File download(String url) throws IOException {
        File folder = new File(getContext().getCacheDir(), "update");
        if (!folder.exists() && !folder.mkdirs()) throw new IOException("Sin carpeta temporal");
        File apk = new File(folder, "villabigotes.apk");
        HttpURLConnection connection = (HttpURLConnection) new URL(url).openConnection();
        connection.setConnectTimeout(15000);
        connection.setReadTimeout(30000);
        try {
            if (connection.getResponseCode() != 200) throw new IOException("HTTP " + connection.getResponseCode());
            long total = connection.getContentLengthLong();
            long done = 0;
            int last = -1;
            try (InputStream in = connection.getInputStream(); OutputStream out = new FileOutputStream(apk)) {
                byte[] buffer = new byte[65536];
                int read;
                while ((read = in.read(buffer)) != -1) {
                    out.write(buffer, 0, read);
                    done += read;
                    int percent = total > 0 ? (int) ((done * 100) / total) : 0;
                    if (percent != last) {
                        last = percent;
                        JSObject progress = new JSObject();
                        progress.put("percent", percent);
                        notifyListeners("progress", progress);
                    }
                }
            }
            if (total > 0 && done != total) throw new IOException("Descarga incompleta");
        } finally {
            connection.disconnect();
        }
        return apk;
    }
}
