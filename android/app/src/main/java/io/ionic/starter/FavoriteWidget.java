package io.ionic.starter;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.os.AsyncTask;
import android.util.Log;
import android.widget.RemoteViews;
import org.json.JSONObject;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

public class FavoriteWidget extends AppWidgetProvider {

    private static final String TAG = "FavoriteWidget";

    static void updateAppWidget(Context context, AppWidgetManager appWidgetManager, int appWidgetId) {
        Log.d(TAG, "=== ACTUALIZANDO WIDGET ID: " + appWidgetId + " ===");

        SharedPreferences prefs = context.getSharedPreferences("CapacitorStorage", Context.MODE_PRIVATE);
        String favJson = prefs.getString("my_single_favorite_game", null);

        if (favJson == null) {
            Log.w(TAG, "No hay favorito");
            showEmptyWidget(context, appWidgetManager, appWidgetId);
            return;
        }

        try {
            JSONObject json = new JSONObject(favJson);
            String title = json.optString("title", "Sin título");
            String salePrice = json.optString("salePrice", "0.00");
            String thumbUrl = json.optString("thumb", "");

            Log.d(TAG, "Juego: " + title + " - Precio: $" + salePrice);

            // Crear views base
            RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.favorite_widget);
            views.setTextViewText(R.id.widget_title, title);
            views.setTextViewText(R.id.widget_price, "$ " + salePrice);

            // ✅ AGREGAR: Intent para abrir la app al tocar el widget
            Intent intent = new Intent(context, MainActivity.class);
            intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            PendingIntent pendingIntent = PendingIntent.getActivity(
                context,
                0,
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
            );
            views.setOnClickPendingIntent(R.id.widget_container, pendingIntent);

            // Actualizar inmediatamente con placeholder
            appWidgetManager.updateAppWidget(appWidgetId, views);

            // Descargar imagen async
            if (!thumbUrl.isEmpty()) {
                new DownloadImageTask(context, appWidgetManager, appWidgetId, title, salePrice).execute(thumbUrl);
            }

        } catch (Exception e) {
            Log.e(TAG, "Error: " + e.getMessage());
            showEmptyWidget(context, appWidgetManager, appWidgetId);
        }
    }

    private static void showEmptyWidget(Context context, AppWidgetManager appWidgetManager, int appWidgetId) {
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.favorite_widget);
        views.setTextViewText(R.id.widget_title, "¡Elige tu favorito!");
        views.setTextViewText(R.id.widget_price, "");
        views.setImageViewResource(R.id.widget_image, android.R.drawable.ic_menu_gallery);
        views.setViewVisibility(R.id.widget_store_icon, android.view.View.GONE);

        // Intent para abrir la app
        Intent intent = new Intent(context, MainActivity.class);
        PendingIntent pendingIntent = PendingIntent.getActivity(
            context,
            0,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        views.setOnClickPendingIntent(R.id.widget_container, pendingIntent);

        appWidgetManager.updateAppWidget(appWidgetId, views);
    }

    private static class DownloadImageTask extends AsyncTask<String, Void, Bitmap> {
        private Context context;
        private AppWidgetManager appWidgetManager;
        private int appWidgetId;
        private String title;
        private String price;

        DownloadImageTask(Context context, AppWidgetManager appWidgetManager, int appWidgetId, String title, String price) {
            this.context = context;
            this.appWidgetManager = appWidgetManager;
            this.appWidgetId = appWidgetId;
            this.title = title;
            this.price = price;
        }

        @Override
        protected Bitmap doInBackground(String... urls) {
            try {
                URL url = new URL(urls[0]);
                HttpURLConnection conn = (HttpURLConnection) url.openConnection();
                conn.setConnectTimeout(5000);
                conn.setReadTimeout(5000);
                conn.connect();
                InputStream input = conn.getInputStream();
                Bitmap bitmap = BitmapFactory.decodeStream(input);
                input.close();
                return bitmap;
            } catch (Exception e) {
                Log.e(TAG, "Error descargando: " + e.getMessage());
                return null;
            }
        }

        @Override
        protected void onPostExecute(Bitmap bitmap) {
            RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.favorite_widget);
            views.setTextViewText(R.id.widget_title, title);
            views.setTextViewText(R.id.widget_price, "$ " + price);

            if (bitmap != null) {
                views.setImageViewBitmap(R.id.widget_image, bitmap);
                Log.d(TAG, "✅ Imagen cargada");
            } else {
                views.setImageViewResource(R.id.widget_image, android.R.drawable.ic_menu_gallery);
            }

            views.setViewVisibility(R.id.widget_store_icon, android.view.View.GONE);

            // Intent para abrir la app
            Intent intent = new Intent(context, MainActivity.class);
            PendingIntent pendingIntent = PendingIntent.getActivity(
                context,
                0,
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
            );
            views.setOnClickPendingIntent(R.id.widget_container, pendingIntent);

            appWidgetManager.updateAppWidget(appWidgetId, views);
        }
    }

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        for (int appWidgetId : appWidgetIds) {
            updateAppWidget(context, appWidgetManager, appWidgetId);
        }
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        super.onReceive(context, intent);
        if (AppWidgetManager.ACTION_APPWIDGET_UPDATE.equals(intent.getAction())) {
            AppWidgetManager appWidgetManager = AppWidgetManager.getInstance(context);
            ComponentName thisWidget = new ComponentName(context, FavoriteWidget.class);
            int[] appWidgetIds = appWidgetManager.getAppWidgetIds(thisWidget);
            onUpdate(context, appWidgetManager, appWidgetIds);
        }
    }
}
