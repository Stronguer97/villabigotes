package com.stronguer97.villabigotes;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/** Guarda y abre la copia de seguridad con el selector de archivos de Android. No necesita permisos. */
@CapacitorPlugin(name = "Copia")
public class CopiaPlugin extends Plugin {

    /** Una partida ocupa pocos KB: más que esto no es una copia nuestra. */
    private static final int TOPE = 2_000_000;

    @PluginMethod
    public void guardar(PluginCall call) {
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("application/json");
        intent.putExtra(Intent.EXTRA_TITLE, call.getString("nombre", "villabigotes.json"));
        startActivityForResult(call, intent, "guardado");
    }

    @ActivityCallback
    private void guardado(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Uri uri = destino(result);
        JSObject respuesta = new JSObject();
        respuesta.put("ok", uri != null);
        if (uri == null) {
            call.resolve(respuesta);
            return;
        }
        try (OutputStream out = getContext().getContentResolver().openOutputStream(uri, "wt")) {
            if (out == null) throw new IOException("Sin acceso al archivo");
            out.write(call.getString("texto", "").getBytes(StandardCharsets.UTF_8));
            out.flush();
        } catch (Exception e) {
            call.reject("No se ha podido guardar", e);
            return;
        }
        call.resolve(respuesta);
    }

    @PluginMethod
    public void abrir(PluginCall call) {
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("*/*");
        startActivityForResult(call, intent, "abierto");
    }

    @ActivityCallback
    private void abierto(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Uri uri = destino(result);
        JSObject respuesta = new JSObject();
        if (uri == null) {
            call.resolve(respuesta);
            return;
        }
        try (InputStream in = getContext().getContentResolver().openInputStream(uri)) {
            if (in == null) throw new IOException("Sin acceso al archivo");
            ByteArrayOutputStream datos = new ByteArrayOutputStream();
            byte[] buffer = new byte[16384];
            int leido;
            while ((leido = in.read(buffer)) != -1) {
                datos.write(buffer, 0, leido);
                if (datos.size() > TOPE) throw new IOException("Archivo demasiado grande");
            }
            respuesta.put("texto", new String(datos.toByteArray(), StandardCharsets.UTF_8));
        } catch (Exception e) {
            call.reject("No se ha podido abrir", e);
            return;
        }
        call.resolve(respuesta);
    }

    private Uri destino(ActivityResult result) {
        Intent datos = result.getData();
        return result.getResultCode() == Activity.RESULT_OK && datos != null ? datos.getData() : null;
    }
}
