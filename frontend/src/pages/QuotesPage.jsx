import Title from "../components/common/Title";
import QuotesList from "../components/quotes/QuotesList";

const QuotesPage = () => {
  return (
    <div className="p-5 lg:p-0 pb-8">
      <Title section_title="Daily quotes are here!" />
      <QuotesList />
    </div>
  );
};

export default QuotesPage;
