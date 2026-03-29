import { useState } from "react";
import { Header } from "@/components/Layout/Header";
import { Inbox } from "@/pages/Inbox";
import { Scheduler } from "@/pages/Scheduler";

const Index = () => {
  const [currentView, setCurrentView] = useState('inbox');

  const renderCurrentView = () => {
    switch (currentView) {
      case 'inbox':
        return <Inbox />;
      case 'scheduler':
        return <Scheduler />;
      default:
        return <Inbox />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header currentView={currentView} onViewChange={setCurrentView} />
      {renderCurrentView()}
    </div>
  );
};

export default Index;
