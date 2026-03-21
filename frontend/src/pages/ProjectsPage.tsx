import { useState } from 'react';
import ProjectList from '../components/ProjectList'
import CategoryFilter from '../components/CategoryFilter';
import WelcomeBand from '../components/WelcomeBand';
import CartSummary from '../components/CartSummary';

function ProjectsPage(){
    
    const [selectedCategories, setSelectedCategores] = useState<string[]>([]);


    return (
        <>
            <div className="container mt-4">
                <CartSummary/>
            <WelcomeBand />
            <div className="row">
                <div className="col-md-3">
                <CategoryFilter selectedCategories={selectedCategories} onCheckboxChange={setSelectedCategores}/>
                </div>
                <div className="col-md-9">
                <ProjectList selectedCategories={selectedCategories}/>
                </div>
            </div>
            </div>
        </>
    );
}

export default ProjectsPage;