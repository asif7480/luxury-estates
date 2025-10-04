import { Button } from "./ui/button";

interface PropertyFiltersProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const PropertyFilters = ({ activeFilter, onFilterChange }: PropertyFiltersProps) => {
  const filters = ["All", "Beachfront", "Mountain", "Urban", "Countryside"];

  return (
    <div className="flex flex-wrap gap-3 justify-center mb-12">
      {filters.map((filter) => (
        <Button
          key={filter}
          variant={activeFilter === filter ? "premium" : "outlined"}
          size="sm"
          onClick={() => onFilterChange(filter)}
          className="transition-all duration-300"
        >
          {filter}
        </Button>
      ))}
    </div>
  );
};

export default PropertyFilters;
