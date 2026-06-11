interface Props {
    language: string
    onSelect: (language: string) => void
}

export function LanguageFilterButton(props: Props) {
  const { language, onSelect } = props;
  return (
    <button
      type="button"
      onClick={() => onSelect(language)}
    >
      {language}
    </button>
  );
}