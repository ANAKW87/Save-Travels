package com.anakw87.savetravels;

import android.content.Context;
import android.content.SharedPreferences;

/** Keeps the last figures the app sent, so the widget can draw without opening the app. */
final class WidgetStore {
    private static final String PREFS = "save_travels_widget";
    private static final String KEY = "data";

    private WidgetStore() {}

    static void save(Context ctx, String json) {
        prefs(ctx).edit().putString(KEY, json).apply();
    }

    static String load(Context ctx) {
        return prefs(ctx).getString(KEY, null);
    }

    private static SharedPreferences prefs(Context ctx) {
        return ctx.getApplicationContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }
}
