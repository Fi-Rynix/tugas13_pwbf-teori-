import React from 'react';
import { Breadcrumb } from '../shared/Breadcrumb';

const BlankPage = () => {
  return (
    <div>
      <h3 className="page-title">Pak Dependenceiesnya Sudah Kedaluwarsa Semua</h3>
      
      <Breadcrumb items={[
        { label: 'Pages', path: '#' },
        { label: 'Blank Page', active: true }
      ]} />

      <div className="card">
        <div className="card-body">
          <h4 className="card-title">Doa UI/UX</h4>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quaestionem voluptatum. Voluptatibus, dolores. Voluptatibus, dolores. Voluptatibus, dolores.</p>
        </div>
      </div>
    </div>
  );
};

export default BlankPage;
