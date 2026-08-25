import React from 'react';
import { getStatusConfig } from '../../utils/statusUtils';
import Badge from '../common/Badge';

const PaymentStatusBadge = ({ status }) => {
  const config = getStatusConfig(status);
  return (
    <Badge className={config.bg} dot={true} dotClassName={config.dot}>
      {config.label}
    </Badge>
  );
};

export default PaymentStatusBadge;
