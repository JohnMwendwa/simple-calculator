interface ResultsProps {
  results: number | null;
  error: string | null;
}

const Resuts = ({ results, error }: ResultsProps) => {
  if (error) {
    return <div role="alert">{error}</div>;
  }

  if (results === null) {
    return <div role="status">Enter two numbers to see the result.</div>;
  }

  return <div role="status">Result: {results}</div>;
};

export default Resuts;
