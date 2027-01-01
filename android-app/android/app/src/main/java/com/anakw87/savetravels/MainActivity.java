package com.anakw87.savetravels;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(TripWidgetPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
