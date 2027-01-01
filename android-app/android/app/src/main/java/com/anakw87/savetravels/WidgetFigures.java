package com.anakw87.savetravels;

import java.text.NumberFormat;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Locale;
import org.json.JSONObject;

/**
 * Works out what the widget shows for a given day from the app's last figures.
 * Same rule as the app: today's cap = trip money left at the start of the day / trip days left, counting today.
 * If the app hasn't been opened yet today, nothing is spent today, so what's left today is the full cap.
 */
final class WidgetFigures {
    final boolean ready;
    final String name;
    final String label;   // "Left today", "Over today's cap", "Your daily cap", "Trip spending"
    final String amount;  // big number
    final String detail;  // "Trip left 1,234 KD"
    final String chip;    // "Day 3 of 10"
    final int barPercent; // share of today's cap spent, -1 when there is no bar
    final boolean over;

    private WidgetFigures(boolean ready, String name, String label, String amount, String detail, String chip, int barPercent, boolean over) {
        this.ready = ready;
        this.name = name;
        this.label = label;
        this.amount = amount;
        this.detail = detail;
        this.chip = chip;
        this.barPercent = barPercent;
        this.over = over;
    }

    static WidgetFigures empty() {
        return new WidgetFigures(false, "Save Travels", "", "", "Open the app to set up your trip", "", -1, false);
    }

    static WidgetFigures from(String json, LocalDate now) {
        if (json == null) return empty();
        try {
            JSONObject o = new JSONObject(json);
            if (!o.optBoolean("ready", false)) return empty();
            String name = o.optString("name", "My trip");
            String unit = o.optString("unit", "KD");
            LocalDate start = LocalDate.parse(o.getString("start"));
            LocalDate end = LocalDate.parse(o.getString("end"));
            LocalDate saved = LocalDate.parse(o.getString("date"));
            double budget = o.optDouble("budget", 0);
            double tripLeft = o.optDouble("tripLeft", 0);
            double spent = o.optDouble("spent", 0);
            double cap = o.optDouble("cap", 0);
            long days = ChronoUnit.DAYS.between(start, end) + 1;

            if (now.isBefore(start)) {
                long until = ChronoUnit.DAYS.between(now, start);
                return new WidgetFigures(true, name, "Your daily cap", money(budget / days, unit),
                        "Trip budget " + money(budget, unit), "Starts in " + until + (until == 1 ? " day" : " days"), -1, false);
            }
            if (now.isAfter(end)) {
                double total = budget - tripLeft;
                return new WidgetFigures(true, name, "Trip spending", money(total, unit),
                        "Budget " + money(budget, unit), "Trip over", -1, false);
            }
            long dayNo = ChronoUnit.DAYS.between(start, now) + 1;
            if (!now.equals(saved)) {
                // A new day the app hasn't seen yet: nothing typed today.
                long left = ChronoUnit.DAYS.between(now, end) + 1;
                double startOfDay = saved.isBefore(start) ? budget : tripLeft;
                cap = startOfDay / left;
                spent = 0;
                tripLeft = startOfDay;
            }
            double leftToday = cap - spent;
            boolean over = leftToday < 0;
            int bar = cap > 0 ? (int) Math.round(Math.min(100, Math.max(0, spent / cap * 100))) : 100;
            return new WidgetFigures(true, name, over ? "Over today's cap" : "Left today", money(Math.abs(leftToday), unit),
                    "Trip left " + money(tripLeft, unit), "Day " + dayNo + " of " + days, bar, over);
        } catch (Exception e) {
            return empty();
        }
    }

    static String money(double v, String unit) {
        return NumberFormat.getIntegerInstance(Locale.US).format(Math.round(v)) + " " + unit;
    }
}
