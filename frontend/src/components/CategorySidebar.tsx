import { Category } from "../types";

interface Props {
  categories: Category[];
  current: string | null;
  onSelect: (slug: string | null) => void;
}

export default function CategorySidebar({ categories, current, onSelect }: Props) {
  return (
    <aside className="w-64 bg-gray-100 p-4 border-r">
      <h2 className="font-bold mb-4 text-lg">Categorías</h2>
      <ul className="space-y-2">
        <li>
          <button
            onClick={() => onSelect(null)}
            className={`w-full text-left p-2 rounded ${
              current === null ? "bg-red-500 text-white" : "hover:bg-gray-200"
            }`}
          >
            Todas
          </button>
        </li>
        {categories.map((c) => (
          <li key={c.id}>
            <button
              onClick={() => onSelect(c.slug)}
              className={`w-full text-left p-2 rounded ${
                current === c.slug
                  ? "bg-red-500 text-white"
                  : "hover:bg-gray-200"
              }`}
            >
              {c.name}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
