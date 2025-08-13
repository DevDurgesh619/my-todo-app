type TodoProps = {
  title: string;
  status: boolean;
  onToggle?: () => void; // callback for toggling
};

export function Todos({ title, status, onToggle }: TodoProps) {
  return (
    <div className="flex justify-between items-center w-full">
      <p
        className={`text-sm font-medium ${
          status ? "line-through text-gray-500" : ""
        }`}
      >
        {title}
      </p>
      <div className="pr-2">
        <input
        type="checkbox"
        checked={status}
        onChange={onToggle}
        className="cursor-pointer "
      />
      </div>
      
    </div>
  );
}
