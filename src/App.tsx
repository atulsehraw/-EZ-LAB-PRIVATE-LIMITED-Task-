import { TreeView } from './components/TreeView';
import { mockTreeData } from './lib/mockData';
import KanbanBoard from './components/KanbanBoard/KanbanBoard';
import './global.css';

function App() {
  return (
   <div className="flex flex-col items-center justify-center min-h-screen p-4">
  <div className="w-full flex justify-center">
    <h1 className="text-2xl font-bold mb-4 text-center alg">
      Tree View Component
    </h1>
      <TreeView initialData={mockTreeData} />
  </div>



  <div className="w-full flex justify-center mt-8">
    <h1 className="text-2xl font-bold mb-4 text-center alg">
      Kanban Board Component
    </h1>
      <KanbanBoard />
  </div>


</div>
  );
}

export default App;




// In your page file (e.g., Home.tsx)
