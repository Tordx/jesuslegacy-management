import Button from "@/components/molecules/buttons";
import { useState } from "react";

type Props = {
  quote: string;
  setQuote: (quote: string) => void;
  onSave: () => void;
};

const Quote = (props: Props) => {
  const { quote, setQuote, onSave } = props;
  const MAX_LENGTH = 130;
  const [initialQuote] = useState(quote);


  const isChanged = quote !== initialQuote;

  return (
    <div className="flex flex-col gap-4 border-t-2 border-gray-400 py-4 mt-4">
      <h1 className="text-2xl font-bold">Edit   Quote</h1>

      <textarea
        value={quote}
        onChange={(e) => {
          setQuote(e.target.value);
          e.target.style.height = "auto";
          e.target.style.height = e.target.scrollHeight + "px";
        }}
        placeholder="Enter quote"
        className="w-full text-lg md:text-3xl font-medium leading-normal resize-none overflow-hidden outline-none"
        rows={3}
        maxLength={MAX_LENGTH}
      />

      <div className="flex justify-end items-center gap-4">
        <div>
          {quote.length}/130
        </div>
        <Button
          onClick={onSave}
          disabled={!isChanged || quote.length === MAX_LENGTH || quote.length === 0}
        >
          Save
        </Button>
      </div>
    </div>
  );
};

export default Quote;