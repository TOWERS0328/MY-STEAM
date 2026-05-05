package io.ionic.starter;

import android.os.Bundle; // Importante
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(WidgetUpdatePlugin.class); // ← PRIMERO
        super.onCreate(savedInstanceState);        // ← DESPUÉS
    }
}
