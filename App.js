import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';

// ============================================================
// TEMA CENTRALIZADO
// ============================================================
const TEMA = {
  colores: {
    fondo: '#f4f6f9',
    superficie: '#ffffff',
    textoPrincipal: '#0f172a',
    textoSecundario: '#475569',
    textoSuave: '#94a3b8',
    borde: '#cbd5e1',
    sumar: '#2563eb',
    restar: '#e11d48',
    reiniciar: '#64748b',
    exito: '#16a34a',
    advertencia: '#d97706',
  },
  espacios: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radios: {
    sm: 8,
    md: 10,
    lg: 16,
  },
  tipografia: {
    titulo: 26,
    subtitulo: 18,
    cuerpo: 16,
    pequena: 14,
    contador: 64,
  },
};

// ============================================================
// CONSTANTES DE NEGOCIO
// ============================================================
const META_INICIAL = 'Práctica de laboratorio';
const META_DIARIA = 10;
const MAXIMO_PERMITIDO = 99;

// ============================================================
// COMPONENTE REUTILIZABLE: BOTÓN
// ============================================================
function BotonAccion({ etiqueta, onPress, color, deshabilitado = false, accessibilityLabel }) {
  return (
    <TouchableOpacity
      style={[
        estilos.boton,
        { backgroundColor: color },
        deshabilitado && estilos.botonDeshabilitado,
      ]}
      onPress={onPress}
      disabled={deshabilitado}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || etiqueta}
      accessibilityState={{ disabled: deshabilitado }}
    >
      <Text style={estilos.textoBoton}>{etiqueta}</Text>
    </TouchableOpacity>
  );
}

// ============================================================
// COMPONENTE REUTILIZABLE: MENSAJE
// ============================================================
function Mensaje({ texto, tipo = 'info' }) {
  const colores = {
    info: TEMA.colores.textoSecundario,
    exito: TEMA.colores.exito,
    advertencia: TEMA.colores.advertencia,
  };
  return (
    <Text style={[estilos.mensaje, { color: colores[tipo] || colores.info }]}>
      {texto}
    </Text>
  );
}

// ============================================================
// COMPONENTE PRINCIPAL
// ============================================================
export default function App() {
  const [meta, setMeta] = useState(META_INICIAL);
  const [cantidad, setCantidad] = useState(0);

  // Lógica del contador
  const sumar = () =>
    setCantidad((prev) => (prev < MAXIMO_PERMITIDO ? prev + 1 : prev));

  const restar = () =>
    setCantidad((prev) => (prev > 0 ? prev - 1 : 0));

  const reiniciar = () => setCantidad(0);

  // Derivados
  const metaAlcanzada = cantidad >= META_DIARIA;
  const enMaximo = cantidad >= MAXIMO_PERMITIDO;
  const enCero = cantidad === 0;
  const nombreMostrado = meta.trim() || 'Sin nombre';
  const colorContador = enCero ? TEMA.colores.textoPrincipal : TEMA.colores.exito;

  return (
    <SafeAreaView style={estilos.safeArea}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={estilos.container}>
          <Text style={estilos.titulo}>Mi Contador Móvil</Text>

          <Text style={estilos.etiqueta}>Actividad actual:</Text>
          <TextInput
            style={estilos.input}
            value={meta}
            onChangeText={setMeta}
            placeholder="Escribe una actividad"
            placeholderTextColor={TEMA.colores.textoSuave}
            maxLength={40}
            accessibilityLabel="Nombre de la actividad"
            returnKeyType="done"
            onSubmitEditing={Keyboard.dismiss}
          />

          <Text style={estilos.metaTexto}>{nombreMostrado}</Text>

          <Text style={[estilos.contador, { color: colorContador }]}>
            {cantidad}
          </Text>

          <View style={estilos.filaBotones}>
            <BotonAccion
              etiqueta="-1"
              onPress={restar}
              color={TEMA.colores.restar}
              deshabilitado={enCero}
              accessibilityLabel="Restar uno"
            />
            <BotonAccion
              etiqueta="+1"
              onPress={sumar}
              color={TEMA.colores.sumar}
              deshabilitado={enMaximo}
              accessibilityLabel="Sumar uno"
            />
          </View>

          {metaAlcanzada && (
            <Mensaje
              texto={`¡Meta de ${META_DIARIA} alcanzada!`}
              tipo="exito"
            />
          )}

          {enMaximo && (
            <Mensaje
              texto={`Límite máximo alcanzado (${MAXIMO_PERMITIDO})`}
              tipo="advertencia"
            />
          )}

          <BototonReiniciar onPress={reiniciar} deshabilitado={enCero} />
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}

// ============================================================
// BOTÓN REINICIAR (variante textual)
// ============================================================
function BototonReiniciar({ onPress, deshabilitado }) {
  return (
    <TouchableOpacity
      style={estilos.botonReiniciar}
      onPress={onPress}
      disabled={deshabilitado}
      activeOpacity={0.6}
      accessibilityRole="button"
      accessibilityLabel="Reiniciar contador"
      accessibilityState={{ disabled: deshabilitado }}
    >
      <Text
        style={[
          estilos.textoReiniciar,
          deshabilitado && estilos.textoDeshabilitado,
        ]}
      >
        Reiniciar
      </Text>
    </TouchableOpacity>
  );
}

// ============================================================
// ESTILOS
// ============================================================
const estilos = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: TEMA.colores.fondo,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: TEMA.espacios.lg,
  },
  titulo: {
    fontSize: TEMA.tipografia.titulo,
    fontWeight: 'bold',
    color: TEMA.colores.textoPrincipal,
    marginBottom: TEMA.espacios.lg,
  },
  etiqueta: {
    alignSelf: 'flex-start',
    fontSize: TEMA.tipografia.pequena,
    color: TEMA.colores.textoSecundario,
    marginBottom: TEMA.espacios.xs,
  },
  input: {
    width: '100%',
    backgroundColor: TEMA.colores.superficie,
    borderWidth: 1,
    borderColor: TEMA.colores.borde,
    borderRadius: TEMA.radios.sm,
    padding: TEMA.espacios.md - 4,
    fontSize: TEMA.tipografia.cuerpo,
    marginBottom: TEMA.espacios.md,
    color: TEMA.colores.textoPrincipal,
  },
  metaTexto: {
    fontSize: TEMA.tipografia.subtitulo,
    color: TEMA.colores.textoSecundario,
    marginBottom: TEMA.espacios.sm,
  },
  contador: {
    fontSize: TEMA.tipografia.contador,
    fontWeight: 'bold',
    marginBottom: TEMA.espacios.lg,
  },
  filaBotones: {
    flexDirection: 'row',
    gap: TEMA.espacios.md,
    marginBottom: TEMA.espacios.sm,
  },
  boton: {
    paddingVertical: TEMA.espacios.md - 2,
    paddingHorizontal: TEMA.espacios.xl - 4,
    borderRadius: TEMA.radios.md,
    minWidth: 88,
    alignItems: 'center',
  },
  botonDeshabilitado: {
    opacity: 0.4,
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: TEMA.tipografia.subtitulo,
    fontWeight: 'bold',
  },
  mensaje: {
    fontSize: TEMA.tipografia.pequena,
    fontWeight: 'bold',
    marginBottom: TEMA.espacios.sm,
    textAlign: 'center',
  },
  botonReiniciar: {
    marginTop: TEMA.espacios.md,
    paddingVertical: TEMA.espacios.sm,
    paddingHorizontal: TEMA.espacios.lg,
  },
  textoReiniciar: {
    color: TEMA.colores.reiniciar,
    fontSize: TEMA.tipografia.pequena + 1,
    textDecorationLine: 'underline',
  },
  textoDeshabilitado: {
    opacity: 0.4,
  },
});