import { Articles } from "@/services/articles";
import { dateFormat } from "@/utils/date-format";

const ArticleCard = (text: string) => {
  return (
    <td className="p-3 truncate " title={text}>
     {text}
    </td>
  );
};

export default ArticleCard;
