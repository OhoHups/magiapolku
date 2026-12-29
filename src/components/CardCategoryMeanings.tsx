type CardCategoryMeaningsProps = {
  loveMeaning: string;
  workMeaning: string;
  moneyMeaning: string;
};

function CardCategoryMeanings({
  loveMeaning,
  workMeaning,
  moneyMeaning,
}: CardCategoryMeaningsProps) {
  return (
    <div className="card-category-meanings">
      <section>
        <h3>Rakkaus</h3>
        <p>{loveMeaning}</p>
      </section>
      <section>
        <h3>Työ</h3>
        <p>{workMeaning}</p>
      </section>
      <section>
        <h3>Raha</h3>
        <p>{moneyMeaning}</p>
      </section>
    </div>
  );
}

export default CardCategoryMeanings;
