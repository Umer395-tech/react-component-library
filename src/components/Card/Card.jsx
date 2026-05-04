import React from 'react';
import './Card.css';

const Card = ({
  title,
  subtitle,
  description,
  image,
  badge,
  badgeColor = 'blue',
  actions,
  variant = 'default',
  hover = true,
  footer,
  children,
}) => {
  return (
    <div className={`card card--${variant} ${hover ? 'card--hover' : ''}`}>
      {image && (
        <div className="card__image-wrap">
          <img src={image} alt={title} className="card__image" />
          {badge && (
            <span className={`card__badge card__badge--${badgeColor}`}>{badge}</span>
          )}
        </div>
      )}

      <div className="card__body">
        {!image && badge && (
          <span className={`card__badge card__badge--${badgeColor} card__badge--inline`}>
            {badge}
          </span>
        )}
        {title && <h3 className="card__title">{title}</h3>}
        {subtitle && <p className="card__subtitle">{subtitle}</p>}
        {description && <p className="card__description">{description}</p>}
        {children}
      </div>

      {actions && <div className="card__actions">{actions}</div>}
      {footer && <div className="card__footer">{footer}</div>}
    </div>
  );
};

export default Card;
