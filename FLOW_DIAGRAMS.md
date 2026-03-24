# Cards Feature - Diagramas de Flujo

## Casuísticas Principales

---

## 1. Tarjeta de Crédito - Flujo Completo

```
┌─────────────────────────────────────────────────────────────────┐
│                    CREDIT CARD FLOW                             │
└─────────────────────────────────────────────────────────────────┘

                    ┌──────────────────┐
                    │  useCardSwitch() │
                    └────────┬─────────┘
                             │
                    ┌────────▼─────────┐
                    │ ¿Tipo = CREDIT?  │
                    └────────┬─────────┘
                             │ Sí
                    ┌────────▼─────────┐
                    │ CreditCardState  │
                    │ {virtual, physical}│
                    └────────┬─────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│ Virtual Card  │   │ Physical Card │   │  Sin tarjeta  │
│ != null       │   │ != null       │   │               │
└───────┬───────┘   └───────┬───────┘   └───────┬───────┘
        │                   │                   │
        ▼                   ▼                   ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│ CreditCard    │   │ CreditCard    │   │ CreditCard    │
│ Enabled       │   │ Enabled       │   │ Empty         │
└───────────────┘   └───────────────┘   └───────────────┘
```

---

## 2. Estados de Tarjeta de Crédito

```
┌─────────────────────────────────────────────────────────────────┐
│                 CREDIT CARD STATUS FLOW                         │
└─────────────────────────────────────────────────────────────────┘

                    ┌──────────────────┐
                    │ CreditCardData   │
                    │ .status          │
                    └────────┬─────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│   ENABLED     │   │   ACCEPTED    │   │  CANCELLED    │
│   (Activa)    │   │ (Por habilitar)│  │ (Cancelada)   │
└───────┬───────┘   └───────┬───────┘   └───────┬───────┘
        │                   │                   │
        ▼                   ▼                   ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│ useGetBalances│   │ Banner con    │   │ Mensaje de    │
│ useGetSummaries│  │ límite aprobado│  │ cancelación   │
│ useGetMovements│  │               │   │               │
└───────┬───────┘   │ Botón:        │   │ Botones:      │
        │           │ "Habilitar    │   │ - Pagar       │
        ▼           │  tarjeta"     │   │ - Ver resúmenes│
┌───────────────┐   └───────────────┘   └───────────────┘
│ Mostrar:      │
│ - Balance     │
│ - Fechas      │
│ - Resúmenes   │
│ - Movimientos │
└───────────────┘
```

---

## 3. Tarjeta Habilitada - Sin Consumos vs Con Consumos

```
┌─────────────────────────────────────────────────────────────────┐
│           ENABLED CARD - MOVEMENTS FLOW                         │
└─────────────────────────────────────────────────────────────────┘

                    ┌──────────────────┐
                    │ CreditCard      │
                    │ Enabled         │
                    └────────┬─────────┘
                             │
                    ┌────────▼─────────┐
                    │ useGetBalances() │
                    └────────┬─────────┘
                             │
                    ┌────────▼─────────┐
                    │ balance.has      │
                    │ Movements?       │
                    └────────┬─────────┘
                             │
            ┌────────────────┼────────────────┐
            │                │                │
            ▼                ▼                ▼
     ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
     │   false     │  │    true     │  │   loading   │
     │ Sin consumos│  │ Con consumos│  │             │
     └──────┬──────┘  └──────┬──────┘  └──────┬──────┘
            │                │                │
            ▼                ▼                ▼
     ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
     │ Balance Card │  │ Balance Card │  │  Spinner    │
     │             │  │             │  │             │
     │ "Próximo    │  │ "Cierra"    │  └─────────────┘
     │  cierre:    │  │ "Vence"     │
     │  DD/MM/YYYY"│  │             │
     └──────┬──────┘  └──────┬──────┘
            │                │
            ▼                ▼
     ┌─────────────┐  ┌─────────────┐
     │ "Sin        │  │ SummaryList │
     │ movimientos"│  │             │
     │             │  │ MovementsList│
     │ "Aún no     │  │             │
     │ tienes      │  │ "Ver más"   │
     │ consumos"   │  │             │
     └─────────────┘  └─────────────┘
```

---

## 4. Tarjeta Adicional - Casuísticas Múltiples

```
┌─────────────────────────────────────────────────────────────────┐
│                 ADDITIONAL CARD FLOW                            │
└─────────────────────────────────────────────────────────────────┘

                    ┌──────────────────┐
                    │ AdditionalCard   │
                    │ Collection       │
                    └────────┬─────────┘
                             │
                    ┌────────▼─────────┐
                    │ totalCount === 0?│
                    └────────┬─────────┘
                             │
            ┌────────────────┼────────────────┐
            │                │                │
            ▼                ▼                ▼
       ┌─────────┐    ┌─────────────┐  ┌──────────────┐
       │   Sí    │    │     No      │  │ totalCount   │
       │         │    │             │  │ >= 3         │
       └────┬────┘    └──────┬──────┘  └──────┬───────┘
            │                │                │
            ▼                ▼                ▼
     ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
     │ "Solicitar  │  │ activeCount │  │ "Límite     │
     │ adicional"  │  │ .length     │  │ alcanzado"  │
     │             │  │             │  │             │
     │ Botón       │  │             │  │ No botón    │
     │ solicitar   │  │             │  │ solicitar   │
     └─────────────┘  └──────┬──────┘  └─────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│ 1 activa      │   │ 1 activa      │   │ 2+ activas    │
│ 0 pendientes  │   │ 1+ pendientes │   │               │
└───────┬───────┘   └───────┬───────┘   └───────┬───────┘
        │                   │                   │
        ▼                   ▼                   ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│ AdditionalCard│   │ AdditionalCard│   │ AdditionalCard│
│ Item          │   │ Item          │   │ Item[]        │
│ (datos)       │   │ (datos)       │   │ (listado)     │
│               │   │               │   │               │
│ + RequestCard │   │ + PendingCard │   │ + RequestCard │
│ (si < 3)      │   │ (solo nombre) │   │ (si < 3)      │
└───────────────┘   └───────────────┘   └───────────────┘
```

---

## 5. Card Selector Modal

```
┌─────────────────────────────────────────────────────────────────┐
│                    CARD SELECTOR FLOW                           │
└─────────────────────────────────────────────────────────────────┘

                    ┌──────────────────┐
                    │  CardsScreen     │
                    │  modalVisible    │
                    │  = false         │
                    └────────┬─────────┘
                             │
                    ┌────────▼─────────┐
                    │ User taps        │
                    │ Selector Button  │
                    └────────┬─────────┘
                             │
                    ┌────────▼─────────┐
                    │ setModalVisible  │
                    │ (true)           │
                    └────────┬─────────┘
                             │
                    ┌────────▼─────────┐
                    │ CardSelectorModal│
                    │ visible = true   │
                    └────────┬─────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│ Back Button   │   │ Tap on Card   │   │ Tap on        │
│               │   │ Item          │   │ Backdrop      │
└───────┬───────┘   └───────┬───────┘   └───────┬───────┘
        │                   │                   │
        ▼                   ▼                   ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│ closeModal()  │   │ handleSelect  │   │ closeModal()  │
│               │   │ (type)        │   │               │
└───────┬───────┘   └───────┬───────┘   └───────┬───────┘
        │                   │                   │
        │                   ▼                   │
        │           ┌───────────────┐           │
        │           │ setActiveType │           │
        │           │ (type)        │           │
        │           └───────┬───────┘           │
        │                   │                   │
        │                   ▼                   │
        │           ┌───────────────┐           │
        └──────────►│ closeModal()  │◄──────────┘
                    │               │
                    │ modalVisible  │
                    │ = false       │
                    └───────────────┘
```

---

## 6. Scroll Animation Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    SCROLL ANIMATION FLOW                        │
└─────────────────────────────────────────────────────────────────┘

                    ┌──────────────────┐
                    │  ScrollView      │
                    │  onScroll event  │
                    └────────┬─────────┘
                             │
                    ┌────────▼─────────┐
                    │ offsetY > 60?    │
                    └────────┬─────────┘
                             │
            ┌────────────────┼────────────────┐
            │                │                │
            ▼                ▼                ▼
       ┌─────────┐    ┌─────────────┐  ┌──────────────┐
       │ < 60px  │    │   > 60px    │  │              │
       │         │    │             │  │              │
       └────┬────┘    └──────┬──────┘  └──────────────┘
            │                │
            ▼                ▼
     ┌─────────────┐  ┌─────────────┐
     │ isScrolled  │  │ isScrolled  │
     │ = false     │  │ = true      │
     └──────┬──────┘  └──────┬──────┘
            │                │
            ▼                ▼
     ┌─────────────┐  ┌─────────────┐
     │ NavBar:     │  │ NavBar:     │
     │ - Gradient  │  │ - Blanco    │
     │ - Iconos    │  │ - Iconos    │
     │   blancos   │  │   oscuros   │
     │ - Selector  │  │ - Selector  │
     │   transparente│ │   gris     │
     │             │  │ - Border    │
     │ StatusBar:  │  │   bottom    │
     │ light       │  │             │
     │             │  │ StatusBar:  │
     │             │  │ dark        │
     └─────────────┘  └─────────────┘
```

---

## 7. Hook Data Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    HOOK DATA FLOW                               │
└─────────────────────────────────────────────────────────────────┘

                    ┌──────────────────┐
                    │ useCardSwitch()  │
                    └────────┬─────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│ useGetCredit  │   │ useGetDebit   │   │ useAdditional │
│ CardData()    │   │ CardData()    │   │ CardData()    │
└───────┬───────┘   └───────┬───────┘   └───────┬───────┘
        │                   │                   │
        ▼                   ▼                   ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────┐
│ CreditCard    │   │ DebitCardData │   │ Additional    │
│ State         │   │               │   │ Collection    │
│ {virtual,     │   │               │   │               │
│  physical}    │   │               │   │               │
└───────┬───────┘   └───────┬───────┘   └───────┬───────┘
        │                   │                   │
        │          ┌────────┴────────┐          │
        │          │                 │          │
        ▼          ▼                 ▼          ▼
┌───────────────────────────────────────────────────────┐
│                   CardDisplay                         │
│                    (router)                           │
└───────────────────────┬───────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        │               │               │
        ▼               ▼               ▼
┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│ CreditCard  │ │ DebitCard   │ │ Additional  │
│             │ │             │ │ Card        │
└──────┬──────┘ └─────────────┘ └──────┬──────┘
       │                               │
       ▼                               ▼
┌─────────────┐                 ┌─────────────┐
│ CreditCard  │                 │ Additional  │
│ Enabled     │                 │ CardItem    │
│             │                 │             │
│ useGet      │                 │ PendingCard │
│ Balances()  │                 │             │
│             │                 │ RequestCard │
│ SummaryList │                 └─────────────┘
│             │
│ Movements   │
│ List        │
└─────────────┘
```

---

## 8. Resumen de Casuísticas

| Casuística | Componente | Hooks Usados |
|------------|------------|--------------|
| Crédito ENABLED sin consumos | CreditCardEnabled | useGetBalances |
| Crédito ENABLED con consumos | CreditCardEnabled + MovementsList | useGetBalances, useGetMovements, useGetSummaries |
| Crédito ACCEPTED | CreditCardAccepted | Ninguno |
| Crédito CANCELLED | CreditCardCancelled | Ninguno |
| Crédito Virtual + Física pendiente | CreditCardEnabled + CreditCardAccepted | useGetBalances |
| Adicional 0 | CreditCardEmpty + RequestCard | Ninguno |
| Adicional 1 activa | AdditionalCardItem + RequestCard | Ninguno |
| Adicional 1 activa + pendientes | AdditionalCardItem + PendingCard | Ninguno |
| Adicional 2-3 activas | AdditionalCardItem[] + RequestCard | Ninguno |
| Adicional límite (3) | AdditionalCardItem[] | Ninguno |
