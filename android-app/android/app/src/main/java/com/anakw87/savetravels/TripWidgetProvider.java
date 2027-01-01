package com.anakw87.savetravels;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.view.View;
import android.widget.RemoteViews;
import java.time.LocalDate;
import java.time.ZoneId;

/** Home screen widget: what's left today and for the trip, with a button to add a payment. */
public class TripWidgetProvider extends AppWidgetProvider {
    private static final String ACTION_NEW_DAY = "com.anakw87.savetravels.NEW_DAY";

    @Override
    public void onUpdate(Context ctx, AppWidgetManager mgr, int[] ids) {
        for (int id : ids) draw(ctx, mgr, id);
        scheduleNewDay(ctx);
    }

    @Override
    public void onDisabled(Context ctx) {
        AlarmManager am = ctx.getSystemService(AlarmManager.class);
        if (am != null) am.cancel(newDayIntent(ctx));
    }

    @Override
    public void onReceive(Context ctx, Intent intent) {
        super.onReceive(ctx, intent);
        String a = intent.getAction();
        if (ACTION_NEW_DAY.equals(a) || Intent.ACTION_DATE_CHANGED.equals(a) || Intent.ACTION_TIME_CHANGED.equals(a) || Intent.ACTION_TIMEZONE_CHANGED.equals(a)) {
            refreshAll(ctx);
        }
    }

    static void refreshAll(Context ctx) {
        AppWidgetManager mgr = AppWidgetManager.getInstance(ctx);
        int[] ids = mgr.getAppWidgetIds(new ComponentName(ctx, TripWidgetProvider.class));
        for (int id : ids) draw(ctx, mgr, id);
        if (ids.length > 0) scheduleNewDay(ctx);
    }

    /** Redraws just after midnight so today's figure moves to the new day's cap. Inexact, so no special permission. */
    private static void scheduleNewDay(Context ctx) {
        AlarmManager am = ctx.getSystemService(AlarmManager.class);
        if (am == null) return;
        ZoneId zone = ZoneId.systemDefault();
        long at = LocalDate.now(zone).plusDays(1).atStartOfDay(zone).toInstant().toEpochMilli() + 60_000L;
        am.set(AlarmManager.RTC, at, newDayIntent(ctx));
    }

    private static PendingIntent newDayIntent(Context ctx) {
        Intent i = new Intent(ctx, TripWidgetProvider.class).setAction(ACTION_NEW_DAY);
        return PendingIntent.getBroadcast(ctx, 2, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static void draw(Context ctx, AppWidgetManager mgr, int id) {
        WidgetFigures f = WidgetFigures.from(WidgetStore.load(ctx), LocalDate.now());
        RemoteViews v = new RemoteViews(ctx.getPackageName(), R.layout.trip_widget);
        v.setTextViewText(R.id.w_name, f.name);
        v.setTextViewText(R.id.w_chip, f.chip);
        v.setViewVisibility(R.id.w_chip, f.chip.isEmpty() ? View.GONE : View.VISIBLE);
        v.setTextViewText(R.id.w_label, f.label);
        v.setViewVisibility(R.id.w_label, f.label.isEmpty() ? View.GONE : View.VISIBLE);
        v.setTextViewText(R.id.w_amount, f.amount);
        v.setViewVisibility(R.id.w_amount, f.amount.isEmpty() ? View.GONE : View.VISIBLE);
        v.setTextColor(R.id.w_amount, ctx.getColor(f.over ? R.color.widget_over : R.color.widget_ink));
        v.setTextViewText(R.id.w_detail, f.detail);
        if (f.barPercent >= 0) {
            v.setViewVisibility(R.id.w_bar, View.VISIBLE);
            v.setProgressBar(R.id.w_bar, 100, Math.max(2, f.barPercent), false);
        } else {
            v.setViewVisibility(R.id.w_bar, View.GONE);
        }
        v.setOnClickPendingIntent(R.id.w_root, open(ctx, null, 0));
        v.setOnClickPendingIntent(R.id.w_add, open(ctx, f.ready ? "add" : null, 1));
        v.setTextViewText(R.id.w_add, f.ready ? "+  Add a payment" : "Open Save Travels");
        mgr.updateAppWidget(id, v);
    }

    private static PendingIntent open(Context ctx, String action, int code) {
        Intent i = new Intent(ctx, MainActivity.class);
        i.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        if (action != null) i.putExtra(TripWidgetPlugin.EXTRA_ACTION, action);
        return PendingIntent.getActivity(ctx, code, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }
}
