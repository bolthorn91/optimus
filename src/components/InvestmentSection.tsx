import type { InvestmentDetail, InvestmentFigure, InvestmentStatus } from '@/content/investments';
import { formatCurrency, formatNumber, formatPercent } from '@/lib/format';

import './investment-section.css';

const STATUS_LABEL: Record<InvestmentStatus, string> = {
  confirmed: 'Confirmado',
  derived: 'Calculado',
  estimated: 'Estimado',
  pending: 'Pendiente',
};

const AVAILABILITY_LABEL = {
  public: 'Público',
  'private-session': 'En la sesión privada',
  internal: 'Uso interno',
} as const;

function figureValue(figure: InvestmentFigure): string {
  if (figure.value === null || figure.currency === null) return 'Dato pendiente';
  if (figure.currency === 'ARS') return `${formatNumber(figure.value)} ARS`;
  return formatCurrency(figure.value, figure.currency);
}

function InvestmentKpi({ label, figure }: { label: string; figure: InvestmentFigure }) {
  return (
    <div className="investment-detail__kpi" data-investment-status={figure.status}>
      <dt>{label}</dt>
      <dd>
        <span className="investment-detail__value">{figureValue(figure)}</span>
        <span className="investment-detail__status">{STATUS_LABEL[figure.status]}</span>
        <span className="investment-detail__note">{figure.note}</span>
      </dd>
    </div>
  );
}

export function InvestmentSection({ investment }: { investment: InvestmentDetail }) {
  return (
    <section className="investment-detail" data-investment-detail id="inversion">
      <header className="investment-detail__header">
        <p className="investment-detail__eyebrow">Inversión · {investment.displayName}</p>
        <h2>Detalle de la inversión</h2>
        <p className="investment-detail__source">
          Fuente: {investment.source} · {investment.asOf}
        </p>
      </header>

      <dl className="investment-detail__kpis" data-investment-kpis>
        <InvestmentKpi
          label="Inversión total del proyecto"
          figure={investment.totalProjectInvestment}
        />
        <InvestmentKpi label="Importe de la oferta (9 unidades)" figure={investment.offerTotal} />
        <InvestmentKpi label="Capital pendiente" figure={investment.pendingCapital} />
        <InvestmentKpi label="Ticket mínimo" figure={investment.minimumTicket} />
      </dl>

      <div className="investment-detail__block">
        <h3>Unidades ofrecidas</h3>
        <div className="investment-detail__table-wrap">
          <table className="investment-detail__units">
            <caption className="investment-detail__sr">
              Unidades de la promoción, superficie, precio de lista y renta estimada
            </caption>
            <thead>
              <tr>
                <th scope="col">Tipología</th>
                <th scope="col">Unidades</th>
                <th scope="col">Superficie</th>
                <th scope="col">Precio de lista</th>
                <th scope="col">Renta estimada</th>
              </tr>
            </thead>
            <tbody>
              {investment.unitTypes.map((unit) => (
                <tr key={unit.bedrooms}>
                  <th scope="row">
                    {unit.bedrooms} dormitorio{unit.bedrooms === 1 ? '' : 's'}
                  </th>
                  <td>{unit.units}</td>
                  <td>
                    {unit.surfaceM2 === null
                      ? 'Dato pendiente'
                      : `${formatNumber(unit.surfaceM2)} m²`}
                  </td>
                  <td>{formatCurrency(unit.listPrice, 'USD')}</td>
                  <td>{formatPercent(unit.annualRentPct)} anual en USD</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="investment-detail__footnote">
          La renta es una estimación de la propuesta y no está garantizada.
        </p>
      </div>

      <div className="investment-detail__block">
        <h3>Estado de las etapas</h3>
        <ul className="investment-detail__stages">
          {investment.stages.map((stage) => (
            <li key={stage.name}>
              <span className="investment-detail__stage-name">{stage.name}</span>
              <span>{stage.units}</span>
              <span className="investment-detail__stage-status">{stage.status}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="investment-detail__block">
        <h3>Documentación</h3>
        <ul className="investment-detail__documents">
          {investment.documents.map((document) => (
            <li key={document.name}>
              <span>{document.name}</span>
              <span className="investment-detail__availability">
                {AVAILABILITY_LABEL[document.availability]}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <p className="investment-detail__disclaimer">{investment.disclaimer}</p>
    </section>
  );
}
