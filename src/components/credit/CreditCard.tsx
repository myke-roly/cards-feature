import React from 'react';
import { View } from 'react-native';
import { CreditCardState, CreditCardStatus } from '../../types/cards.types';
import { CreditCardEnabled } from './CreditCardEnabled';
import { CreditCardAccepted } from './CreditCardAccepted';
import { CreditCardCancelled } from './CreditCardCancelled';
import { CreditCardEmpty } from './CreditCardEmpty';

interface CreditCardProps {
  data: CreditCardState;
}

export const CreditCard: React.FC<CreditCardProps> = ({ data }) => {
  const hasVirtual = !!data.virtualCard;
  const hasPhysical = !!data.physicalCard;
  const virtualEnabled = hasVirtual && data.virtualCard!.status === CreditCardStatus.ENABLED;
  const physicalEnabled = hasPhysical && data.physicalCard!.status === CreditCardStatus.ENABLED;
  const physicalPending = hasPhysical && data.physicalCard!.status === CreditCardStatus.ACCEPTED;

  // Caso 1: Virtual habilitada + Física pendiente
  if (hasVirtual && virtualEnabled && hasPhysical && physicalPending) {
    return (
      <View>
        <CreditCardEnabled card={data.virtualCard!} />
        <CreditCardAccepted data={data.physicalCard!} />
      </View>
    );
  }

  // Caso 2: Física habilitada (prioridad)
  if (hasPhysical && physicalEnabled) {
    return <CreditCardEnabled card={data.physicalCard!} />;
  }

  // Caso 3: Solo virtual habilitada
  if (hasVirtual && virtualEnabled) {
    return <CreditCardEnabled card={data.virtualCard!} />;
  }

  // Caso 4: Virtual Accepted
  if (hasVirtual && data.virtualCard!.status === CreditCardStatus.ACCEPTED) {
    return <CreditCardAccepted data={data.virtualCard!} />;
  }

  // Caso 5: Virtual Cancelled
  if (hasVirtual && data.virtualCard!.status === CreditCardStatus.CANCELLED) {
    return <CreditCardCancelled data={data.virtualCard!} />;
  }

  // Caso 6: Física Accepted
  if (hasPhysical && physicalPending) {
    return <CreditCardAccepted data={data.physicalCard!} />;
  }

  // Caso 7: Física Cancelled
  if (hasPhysical && data.physicalCard!.status === CreditCardStatus.CANCELLED) {
    return <CreditCardCancelled data={data.physicalCard!} />;
  }

  // No tiene ninguna tarjeta
  return <CreditCardEmpty />;
};
