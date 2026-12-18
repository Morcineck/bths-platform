package com.bths.platform.usuario;

import java.util.Locale;

public final class NormalizadorEmail {

    private NormalizadorEmail() {
    }

    public static String normalizar(String email) {
        if (email == null) {
            return null;
        }

        return email.trim().toLowerCase(Locale.ROOT);
    }
}
