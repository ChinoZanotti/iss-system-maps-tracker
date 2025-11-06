import CharItem from "./CharItem";
import issData from "../assets/iss.json";
import "./CharList.css"
import { useMemo } from "react";

export default function CharList({ selectedRanks, filterText }) {
  const filteredCharacters = useMemo(() => {
    const hasAnyRank = selectedRanks.size > 0;

    return issData.systems
    .filter((data) => 
    data.name.toLowerCase().includes(filterText.toLowerCase())
    )
    .filter((data) => 
    hasAnyRank ? selectedRanks.has(data.systemVisited) : true
    );
  }, [selectedRanks, filterText]);

  return (
    <div className="char-list">
      {filteredCharacters.map((element) => (
        <CharItem
          key={element.id}
          visited={element.systemVisited}
          name={element.name}
        />
      ))}
    </div>
  );
}