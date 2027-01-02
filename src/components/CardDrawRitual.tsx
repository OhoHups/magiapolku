function CardDrawRitual({ message }: { message: string }) {
  return (
    <div className="card-draw-ritual" role="status" aria-live="polite">
      <div className="card-draw-ritual-aura" aria-hidden="true">
        <div className="card-draw-ritual-card">✦</div>
      </div>
      <p>{message}</p>
    </div>
  );
}

export default CardDrawRitual;
