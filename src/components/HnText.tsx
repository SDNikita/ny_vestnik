import DOMPurify from 'dompurify';

type HnTextProps = {
  text: string;
};
//для отображения текста когда будет приходить строка с html разметкой
export default function HnText({ text }: HnTextProps) {
  const cleanHtml = DOMPurify.sanitize(text, {
    ALLOWED_TAGS: ['p', 'br', 'a', 'i', 'em', 'b', 'strong', 'pre', 'code'],
    ALLOWED_ATTR: ['href'],
  });

  return <div dangerouslySetInnerHTML={{ __html: cleanHtml }} />; //вставить очищенную строку как html
}