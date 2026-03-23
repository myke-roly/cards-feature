# Cards Feature - React Native + TypeScript

Feature completo para gestión de tarjetas de crédito, débito y adicionales.

---

## Tabla de Contenido

1. [Arquitectura General](#arquitectura-general)
2. [Estructura de Directorios](#estructura-de-directorios)
3. [Tipos y Enums](#tipos-y-enums)
4. [Hooks](#hooks)
5. [Componentes](#componentes)
6. [Casuísticas por Tipo de Tarjeta](#casuísticas-por-tipo-de-tarjeta)
7. [Diagramas de Arquitectura](#diagramas-de-arquitectura)
8. [Guía de Testing](#guía-de-testing)

---

## Arquitectura General

```
┌─────────────────────────────────────────────────────────────────┐
│                        APP.TSX                                  │
│                          │                                      │
│                    CardsScreen                                  │
│                     ┌────┴────┐                                 │
│                     │         │                                 │
│              CardSwitch    CardDisplay                          │
│                     │         │                                 │
│              useCardSwitch   │                                  │
│                ┌────┼────┐   │                                  │
│                │    │    │   │                                  │
│          Credit  Debit  Additional                              │
│           Hook    Hook     Hook                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Principios de Arquitectura

- **Separación de concerns**: Tipos, hooks, componentes y pantallas separados
- **Hooks individuales**: Cada tipo de tarjeta tiene su propio hook con data fake
- **Componentes por estado**: Cada estado tiene su componente específico
- **TypeScript estricto**: Todos los tipos están definidos y validados
- **Escalabilidad**: Fácil agregar nuevos tipos de tarjeta o estados

---

## Estructura de Directorios

```
src/
├── constants/
│   └── cardTypes.ts              # Enums, labels, colores, constantes (compartido)
├── types/
│   └── cards.types.ts            # Interfaces y tipos TypeScript (compartido)
├── hooks/
│   ├── useCardSwitch.ts          # Hook principal del switch (compartido)
│   ├── credit/
│   │   └── useGetCreditCardData.ts
│   ├── debit/
│   │   └── useDebitCardData.ts
│   └── additional/
│       └── useAdditionalCardData.ts
├── components/
│   ├── CardSwitch.tsx            # Toggle de 3 posiciones (compartido)
│   ├── CardDisplay.tsx           # Router de componentes (compartido)
│   ├── index.ts                  # Barrel exports (compartido)
│   ├── credit/
│   │   └── CreditCard.tsx
│   ├── debit/
│   │   └── DebitCard.tsx
│   └── additional/
│       └── AdditionalCard.tsx
└── screens/
    └── CardsScreen.tsx           # Pantalla principal (compartido)
```

### Estructura Modular

La arquitectura está organizada por **dominio** (tipo de tarjeta) para facilitar:

- **Escalabilidad**: Agregar nuevas tarjetas sin afectar las existentes
- **Mantenibilidad**: Código aislado por feature
- **Reutilización**: Componentes y hooks compartidos en la raíz
- **Testing**: Cada módulo puede testearse independientemente

### Archivos Compartidos

| Archivo | Ubicación | Propósito |
|---------|-----------|-----------|
| `cardTypes.ts` | `constants/` | Enums, labels, colores, constantes globales |
| `cards.types.ts` | `types/` | Todas las interfaces TypeScript |
| `useCardSwitch.ts` | `hooks/` | Orquesta switch entre tarjetas |
| `CardSwitch.tsx` | `components/` | UI del toggle de 3 posiciones |
| `CardDisplay.tsx` | `components/` | Router que renderiza componente según tipo |
| `CardsScreen.tsx` | `screens/` | Pantalla principal |

---

## Tipos y Enums

### CardType
```typescript
enum CardType {
  CREDIT = 'credit',
  DEBIT = 'debit',
  ADDITIONAL = 'additional',
}
```

### CardVariant
```typescript
enum CardVariant {
  PHYSICAL = 'physical',
  VIRTUAL = 'virtual',
}
```

### CreditCardStatus
```typescript
enum CreditCardStatus {
  ENABLED = 'enabled',      // Lista para usar
  ACCEPTED = 'accepted',    // Pendiente por habilitar
  CANCELLED = 'cancelled',  // Ya no disponible
}
```

### DebitCardStatus
```typescript
enum DebitCardStatus {
  ACTIVE = 'active',    // Lista para usar
  BLOCKED = 'blocked',  // Bloqueada temporalmente
  EXPIRED = 'expired',  // Fecha de vencimiento pasada
}
```

### AdditionalCardStatus
```typescript
enum AdditionalCardStatus {
  ACTIVE = 'active',      // Lista para usar
  PENDING = 'pending',    // Pendiente por habilitar
  CANCELLED = 'cancelled', // Cancelada
}
```

### Interfaces Principales

```typescript
// Estado de tarjeta de crédito (virtual + física)
interface CreditCardState {
  virtualCard: CreditCardData | null;
  physicalCard: CreditCardData | null;
}

// Colección de tarjetas adicionales
interface AdditionalCardCollection {
  cards: AdditionalCardData[];
  activeCount: number;
  pendingCount: number;
  totalCount: number;
  canRequestMore: boolean;
}

// Summary para el switch
interface CardSummary {
  type: CardType;
  lastFourDigits: string;
  label: string;
  color: string;
  status: AnyCardStatus;
  isEnabled: boolean;
  variant: CardVariant;
  isVirtual: boolean;
  additionalCount?: number;
}
```

---

## Hooks

### useCardSwitch
**Ubicación**: `src/hooks/useCardSwitch.ts`

Hook principal que orquesta el switch entre tarjetas.

**Retorna**:
```typescript
{
  activeType: CardType,           // Tipo activo actual
  setActiveType: (type) => void,  // Función para cambiar tipo
  cardData: SwitchableData,       // Data del tipo activo
  loading: boolean,
  error: string | null,
  cardSummaries: CardSummary[],   // Info para el switch
}
```

**Diagrama de flujo**:
```
useCardSwitch()
    │
    ├── useState(activeType)
    │
    ├── useGetCreditCardData() ──→ CreditCardState
    ├── useDebitCardData() ──────→ DebitCardData
    └── useAdditionalCardData() ─→ AdditionalCardCollection
            │
            └── useMemo(cardSummaries)
                    │
                    └── Retorna { activeType, cardData, cardSummaries }
```

---

### useGetCreditCardData
**Ubicación**: `src/hooks/useGetCreditCardData.ts`

Retorna el estado de las tarjetas de crédito (virtual y física).

**Retorna**:
```typescript
{
  data: CreditCardState,
  loading: boolean,
  error: string | null,
  refetch: () => void,
}
```

**Escenarios disponibles** (cambiar `CURRENT_SCENARIO`):
| Escenario | Virtual | Física |
|-----------|---------|--------|
| `VIRTUAL_ONLY` | ENABLED | null |
| `PHYSICAL_ONLY` | null | ENABLED |
| `BOTH` | ENABLED | ENABLED |
| `VIRTUAL_ENABLED_PHYSICAL_PENDING` | ENABLED | ACCEPTED |

---

### useDebitCardData
**Ubicación**: `src/hooks/useDebitCardData.ts`

Retorna datos de la tarjeta de débito.

**Retorna**:
```typescript
{
  data: DebitCardData,
  loading: boolean,
  error: string | null,
  refetch: () => void,
}
```

---

### useAdditionalCardData
**Ubicación**: `src/hooks/useAdditionalCardData.ts`

Retorna la colección de tarjetas adicionales con metadata.

**Retorna**:
```typescript
{
  data: AdditionalCardCollection,
  loading: boolean,
  error: string | null,
  refetch: () => void,
}
```

**Escenarios disponibles** (cambiar `CURRENT_SCENARIO`):
| Escenario | Activas | Pendientes | Total |
|-----------|---------|------------|-------|
| `EMPTY` | 0 | 0 | 0 |
| `SINGLE_ACTIVE` | 1 | 0 | 1 |
| `ACTIVE_WITH_PENDING` | 1 | 1 | 2 |
| `ACTIVE_WITH_MULTIPLE_PENDING` | 1 | 2 | 3 |
| `TWO_ACTIVE` | 2 | 0 | 2 |
| `THREE_ACTIVE` | 3 | 0 | 3 |

---

## Componentes

### CardSwitch
**Ubicación**: `src/components/CardSwitch.tsx`

Toggle de 3 posiciones para cambiar entre tipos de tarjeta.

**Props**:
```typescript
{
  activeType: CardType,
  onTypeChange: (type: CardType) => void,
  cardSummaries: CardSummary[],
}
```

**Comportamiento**:
- Muestra label + últimos 4 dígitos (si está habilitada)
- Muestra `•••• ••••` si no está habilitada
- Badge "Virtual" si la tarjeta es virtual
- Color dinámico según estado
- Para adicionales: muestra `Adicional (N)` según cantidad activa

---

### CardDisplay
**Ubicación**: `src/components/CardDisplay.tsx`

Router que renderiza el componente correcto según el tipo activo.

**Props**:
```typescript
{
  activeType: CardType,
  cardData: CardData | CreditCardState | AdditionalCardCollection | null,
  loading: boolean,
  error: string | null,
}
```

**Diagrama**:
```
CardDisplay
    │
    ├── loading → ActivityIndicator
    ├── error → Error message
    ├── null → Empty state
    │
    └── activeType:
        ├── CREDIT → CreditCard
        ├── DEBIT → DebitCard
        └── ADDITIONAL → AdditionalCard
```

---

### CreditCard
**Ubicación**: `src/components/CreditCard.tsx`

Maneja todas las casuísticas de tarjeta de crédito.

**Props**:
```typescript
{
  data: CreditCardState,  // { virtualCard, physicalCard }
}
```

**Componentes internos**:
- `CreditCardItem`: Renderiza datos de una tarjeta individual
- `RequestPhysicalCard`: Botón para solicitar tarjeta física
- `EnablePhysicalCard`: Botón para habilitar tarjeta física pendiente

**Diagrama de decisión**:
```
CreditCard
    │
    ├─ ¿Virtual ENABLED + Física ACCEPTED?
    │   └─ CreditCardItem(virtual) + EnablePhysicalCard
    │
    ├─ ¿Física ENABLED?
    │   └─ CreditCardItem(física)
    │
    ├─ ¿Solo Virtual ENABLED?
    │   └─ CreditCardItem(virtual) + RequestPhysicalCard
    │
    ├─ ¿Virtual ACCEPTED?
    │   └─ CreditCardItem(virtual) [sin datos sensibles]
    │
    └─ ¿Física ACCEPTED?
        └─ CreditCardItem(física) [sin datos sensibles]
```

---

### DebitCard
**Ubicación**: `src/components/DebitCard.tsx`

Muestra información de la tarjeta de débito.

**Contenido mostrado**:
- Header con tipo + badge de estado + badge "Virtual" (si aplica)
- Nombre del titular
- Saldo disponible (destacado)
- Cuenta vinculada
- Último depósito + fecha

---

### AdditionalCard
**Ubicación**: `src/components/AdditionalCard.tsx`

Maneja todas las casuísticas de tarjetas adicionales.

**Props**:
```typescript
{
  data: AdditionalCardCollection,
}
```

**Componentes internos**:
- `AdditionalCardItem`: Renderiza datos de una adicional individual
- `PendingAdditionalCard`: Muestra adicional pendiente (solo nombre)
- `RequestAdditionalCard`: Botón para solicitar nueva adicional

**Diagrama de decisión**:
```
AdditionalCard
    │
    ├─ ¿totalCount === 0?
    │   └─ RequestAdditionalCard (puede solicitar)
    │
    ├─ ¿1 activa + 0 pendientes?
    │   └─ AdditionalCardItem + RequestAdditionalCard
    │
    ├─ ¿1 activa + 1+ pendientes?
    │   └─ AdditionalCardItem + PendingAdditionalCard[] + RequestAdditionalCard
    │
    ├─ ¿2+ activas?
    │   └─ AdditionalCardItem[] + RequestAdditionalCard
    │
    └─ ¿Solo pendientes?
        └─ PendingAdditionalCard[] + RequestAdditionalCard
```

---

## Casuísticas por Tipo de Tarjeta

### Tarjeta de Crédito

#### Variantes
- **Virtual**: Generada digitalmente, sin tarjeta física
- **Física**: Tarjeta plástica tradicional

#### Estados

| Estado | Badge | Número | Datos Sensibles | Acciones |
|--------|-------|--------|-----------------|----------|
| ENABLED | Verde | ✅ Visible | ✅ Sí | Pagar, Ver resúmenes |
| ACCEPTED | Naranja | ❌ Oculto | ❌ No | Habilitar |
| CANCELLED | Rojo | ✅ Visible | ❌ No | Pagar, Ver resúmenes |

#### Casuísticas Especiales

**1. Solo Virtual Habilitada**
```
┌─────────────────────────────────┐
│ Tarjeta de Crédito              │
│ [Activa] [Virtual]              │
│ **** **** **** 4532             │
│                                 │
│ JUAN CARLOS PEREZ               │
│                                 │
│ Disponible        $31,500.00    │
│ ══════════════════░░░░░░░░░░░░  │
│ Usado $18,500    Límite $50,000 │
│                                 │
│ Fecha de corte     15/01/2026   │
│ Pago mínimo         $925.00     │
│ Pago total       $18,500.00     │
├─────────────────────────────────┤
│ ¿Quieres una tarjeta física?    │
│ [Solicitar tarjeta física]      │
└─────────────────────────────────┘
```

**2. Virtual Habilitada + Física Pendiente**
```
┌─────────────────────────────────┐
│ Tarjeta de Crédito              │
│ [Activa] [Virtual]              │
│ **** **** **** 4532             │
│                                 │
│ JUAN CARLOS PEREZ               │
│ ... (datos completos)           │
├─────────────────────────────────┤
│ Tarjeta de Crédito              │
│ [Por habilitar] [Física]        │
│                                 │
│ Tu tarjeta física está lista    │
│ Habilítala para usarla          │
│ [Habilitar tarjeta física]      │
└─────────────────────────────────┘
```

**3. Solo Física Habilitada**
```
┌─────────────────────────────────┐
│ Tarjeta de Crédito              │
│ [Activa] [Física]               │
│ **** **** **** 7788             │
│                                 │
│ JUAN CARLOS PEREZ               │
│ ... (datos completos)           │
└─────────────────────────────────┘
```

---

### Tarjeta de Débito

#### Variantes
- **Virtual**: Para compras online
- **Física**: Para uso en cajeros y establecimientos

#### Estados

| Estado | Badge | Color | Acciones |
|--------|-------|-------|----------|
| ACTIVE | Activa | Verde | Retirar, Transferir |
| BLOCKED | Bloqueada | Naranja | Desbloquear |
| EXPIRED | Vencida | Rojo | Renovar |

#### Contenido Mostrado
```
┌─────────────────────────────────┐
│ Tarjeta de Débito               │
│ [Activa] [Virtual]              │
│ **** **** **** 7891             │
│                                 │
│ JUAN CARLOS PEREZ               │
│                                 │
│ Saldo disponible                │
│ $24,350.75                      │
│                                 │
│ Cuenta vinculada   Cuenta Nómina│
│ Último depósito    $15,000.00   │
│ Fecha depósito     01/03/2026   │
└─────────────────────────────────┘
```

---

### Tarjeta Adicional

#### Reglas
- Máximo **3 adicionales** por cuenta
- Solo puede ser **física** (no virtual)
- Puede tener múltiples con diferentes estados

#### Estados

| Estado | Badge | Datos Sensibles | Acciones |
|--------|-------|-----------------|----------|
| ACTIVE | Verde | ✅ Sí | Pagar, Ver movimientos |
| PENDING | Naranja | ❌ No (solo nombre) | Ver instrucciones |
| CANCELLED | Roja | ❌ No | Ver historial |

#### Casuísticas

**1. Sin Adicionales (0)**
```
┌─────────────────────────────────┐
│ ¿Necesitas una tarjeta          │
│ adicional?                      │
│                                 │
│ Solicita hasta 3 tarjetas       │
│ adicionales para tu familia     │
│                                 │
│ [Solicitar adicional]           │
└─────────────────────────────────┘
```

**2. Una Activa**
```
┌─────────────────────────────────┐
│ Tarjeta Adicional               │
│ [Activa]                        │
│ **** **** **** 2156             │
│                                 │
│ MARIA ELENA PEREZ               │
│ ... (datos completos)           │
├─────────────────────────────────┤
│ ¿Necesitas una tarjeta          │
│ adicional?                      │
│ [Solicitar adicional]           │
└─────────────────────────────────┘
```

**3. Una Activa + Una Pendiente**
```
┌─────────────────────────────────┐
│ Tarjeta Adicional               │
│ [Activa]                        │
│ **** **** **** 2156             │
│                                 │
│ MARIA ELENA PEREZ               │
│ ... (datos completos)           │
├─────────────────────────────────┤
│ Tarjeta Adicional               │
│ [Pendiente]                     │
│                                 │
│ PEDRO GONZALEZ                  │
│                                 │
│ Pendiente de habilitación       │
│ [Ver instrucciones para habilitar]│
├─────────────────────────────────┤
│ [Solicitar adicional]           │
└─────────────────────────────────┘
```

**4. Dos Activas**
```
┌─────────────────────────────────┐
│ Tarjeta Adicional               │
│ [Activa]                        │
│ **** **** **** 2156             │
│ MARIA ELENA PEREZ               │
│ ... (datos completos)           │
├─────────────────────────────────┤
│ Tarjeta Adicional               │
│ [Activa]                        │
│ **** **** **** 3344             │
│ CARLOS ALBERTO PEREZ            │
│ ... (datos completos)           │
├─────────────────────────────────┤
│ [Solicitar adicional]           │
└─────────────────────────────────┘
```

**5. Tres Activas (Límite)**
```
┌─────────────────────────────────┐
│ Tarjeta Adicional 1             │
│ [Activa] **** **** **** 2156    │
│ ...                             │
├─────────────────────────────────┤
│ Tarjeta Adicional 2             │
│ [Activa] **** **** **** 3344    │
│ ...                             │
├─────────────────────────────────┤
│ Tarjeta Adicional 3             │
│ [Activa] **** **** **** 5566    │
│ ...                             │
├─────────────────────────────────┤
│ Límite alcanzado                │
│ Has alcanzado el máximo de 3    │
│ tarjetas adicionales            │
└─────────────────────────────────┘
```

---

## Diagramas de Arquitectura

### Flujo de Datos General

```
┌──────────────────────────────────────────────────────────────────┐
│                         CardsScreen                              │
│                                                                  │
│   const { activeType, cardData, cardSummaries } = useCardSwitch()│
│                                  │                               │
│         ┌────────────────────────┼────────────────────┐         │
│         │                        │                    │         │
│         ▼                        ▼                    ▼         │
│   CardSwitch              CardDisplay           (loading)      │
│   (cardSummaries)              │                               │
│                          ┌─────┴─────┐                         │
│                          │           │                         │
│                          ▼           ▼                         │
│                     CreditCard   DebitCard   AdditionalCard    │
│                          │           │            │            │
│                    CreditCardState  DebitCard  Collection      │
└──────────────────────────────────────────────────────────────────┘
```

### Hook Principal (useCardSwitch)

```
                    useCardSwitch()
                          │
         ┌────────────────┼────────────────┐
         │                │                │
         ▼                ▼                ▼
  useGetCreditCardData  useDebitCardData  useAdditionalCardData
         │                │                │
         ▼                ▼                ▼
  CreditCardState     DebitCardData   AdditionalCardCollection
         │                │                │
         └────────────────┼────────────────┘
                          │
                          ▼
                   useMemo(() => {
                     // Calcular cardSummaries
                     // Determinar active data
                   })
                          │
                          ▼
                   {
                     activeType,
                     cardData,
                     cardSummaries,
                     loading,
                     error
                   }
```

### Componente CreditCard

```
                    CreditCard({ data: CreditCardState })
                                    │
                    ┌───────────────┼───────────────┐
                    │               │               │
                    ▼               ▼               ▼
            ¿Virtual ENABLED?  ¿Physical ENABLED?  ¿Solo pendientes?
                    │               │               │
                    ▼               ▼               ▼
          ┌─────────┴─────────┐     │         CreditCardItem
          │                   │     │         (status ACCEPTED)
          ▼                   ▼     ▼
  CreditCardItem      CreditCardItem
  (virtual)           (physical)
          │
          ├─ ¿Física ACCEPTED?
          │         │
          │         ▼
          │   EnablePhysicalCard
          │
          └─ ¿Sin física?
                    │
                    ▼
            RequestPhysicalCard
```

### Componente AdditionalCard

```
                 AdditionalCard({ data: Collection })
                                    │
                         ¿totalCount === 0?
                          ┌────┴────┐
                          │         │
                          ▼         ▼
                         Sí        No
                          │         │
                          ▼         │
              RequestAdditionalCard │
                                    │
                    ┌───────────────┼───────────────┐
                    │               │               │
                    ▼               ▼               ▼
           1 activa + pendientes  Múltiples activas  Solo pendientes
                    │               │               │
                    ▼               ▼               ▼
        ┌──────────┴─────┐   AdditionalCardItem[]  PendingCard[]
        │                │         │                     │
        ▼                ▼         ▼                     ▼
  AdditionalCardItem  PendingCard[]  RequestAdditionalCard
        │
        └─→ RequestAdditionalCard (si canRequestMore)
```

### Flujo de Estados

```
CreditCardStatus:
┌─────────┐     ┌──────────┐     ┌───────────┐
│ ACCEPTED │────→│  ENABLED  │────→│ CANCELLED │
└─────────┘     └──────────┘     └───────────┘
  (Pendiente)     (Activa)        (Cancelada)

DebitCardStatus:
┌────────┐     ┌────────┐     ┌────────┐
│ ACTIVE  │────→│ BLOCKED │     │ EXPIRED │
└────────┘     └────────┘     └────────┘
  (Activa)     (Bloqueada)    (Vencida)

AdditionalCardStatus:
┌─────────┐     ┌────────┐     ┌───────────┐
│ PENDING  │────→│  ACTIVE  │────→│ CANCELLED │
└─────────┘     └────────┘     └───────────┘
  (Pendiente)    (Activa)      (Cancelada)
```

---

## Guía de Testing

### Cambiar Escenarios

**1. Tarjeta de Crédito**

Archivo: `src/hooks/useGetCreditCardData.ts`
Línea: `const CURRENT_SCENARIO = 'VIRTUAL_ONLY';`

Opciones:
- `'VIRTUAL_ONLY'` - Solo virtual habilitada
- `'PHYSICAL_ONLY'` - Solo física habilitada
- `'BOTH'` - Ambas habilitadas
- `'VIRTUAL_ENABLED_PHYSICAL_PENDING'` - Virtual activa + física pendiente

**2. Tarjeta Adicional**

Archivo: `src/hooks/useAdditionalCardData.ts`
Línea: `const CURRENT_SCENARIO = 'EMPTY';`

Opciones:
- `'EMPTY'` - Sin adicionales
- `'SINGLE_ACTIVE'` - Una activa
- `'ACTIVE_WITH_PENDING'` - Una activa + una pendiente
- `'ACTIVE_WITH_MULTIPLE_PENDING'` - Una activa + dos pendientes
- `'TWO_ACTIVE'` - Dos activas
- `'THREE_ACTIVE'` - Tres activas (límite)

### Ejecutar el Proyecto

```bash
cd /Users/mike/Desktop/cards-feature
npx expo start
```

### Verificar TypeScript

```bash
npx tsc --noEmit
```

---

## Constantes Importantes

```typescript
// Máximo de tarjetas adicionales
MAX_ADDITIONAL_CARDS = 3

// Colores por tipo
CARD_TYPE_COLORS = {
  CREDIT: '#1A73E8',    // Azul
  DEBIT: '#34A853',     // Verde
  ADDITIONAL: '#EA4335', // Rojo
}

// Colores por estado
STATUS_COLORS = {
  ENABLED/ACTIVE: '#34A853',  // Verde
  ACCEPTED/PENDING: '#F9AB00', // Naranja
  CANCELLED/BLOCKED/EXPIRED: '#EA4335', // Rojo
}
```

---

## License

Privado - Uso interno
