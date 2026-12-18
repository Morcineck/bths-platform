package com.bths.platform.usuario;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

class NormalizadorEmailTest {

    @Test
    void deveColocarEmMinusculasETirarEspacosDasPontas() {
        String resultado =
                NormalizadorEmail.normalizar("  Gabwallacy2@Gmail.com ");

        assertEquals("gabwallacy2@gmail.com", resultado);
    }

    @Test
    void deveManterEmailQueJaEstaNormalizado() {
        assertEquals(
                "hospede@beattrips.com",
                NormalizadorEmail.normalizar("hospede@beattrips.com")
        );
    }

    @Test
    void deveRetornarNullQuandoEmailForNull() {
        assertNull(NormalizadorEmail.normalizar(null));
    }
}
