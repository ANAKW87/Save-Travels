package com.anakw87.savetravels;

import android.content.Intent;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Bridge between the web app and the home screen widget. */
@CapacitorPlugin(name = "TripWidget")
public class TripWidgetPlugin extends Plugin {
    public static final String EXTRA_ACTION = "save_travels_action";
    private String pending = null;

    @Override
    public void load() {
        Intent start = getActivity().getIntent();
        if (start != null) {
            pending = start.getStringExtra(EXTRA_ACTION);
            start.removeExtra(EXTRA_ACTION);
        }
    }

    /** The web app sends its figures as JSON text each time they change. */
    @PluginMethod
    public void update(PluginCall call) {
        String data = call.getString("data");
        if (data == null) {
            call.reject("No data");
            return;
        }
        WidgetStore.save(getContext(), data);
        TripWidgetProvider.refreshAll(getContext());
        call.resolve();
    }

    /** What the widget asked for when it opened the app, if anything. Read once. */
    @PluginMethod
    public void getAction(PluginCall call) {
        JSObject ret = new JSObject();
        if (pending != null) ret.put("screen", pending);
        pending = null;
        call.resolve(ret);
    }

    @Override
    protected void handleOnNewIntent(Intent intent) {
        super.handleOnNewIntent(intent);
        if (intent == null) return;
        String action = intent.getStringExtra(EXTRA_ACTION);
        if (action == null) return;
        intent.removeExtra(EXTRA_ACTION);
        JSObject ret = new JSObject();
        ret.put("screen", action);
        notifyListeners("action", ret);
    }
}
