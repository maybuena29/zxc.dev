import React from 'react';
import { MainDeskStation } from './MainDeskStation';
import { ProjectRigStation } from './ProjectRigStation';
import { BookshelfStation } from './BookshelfStation';
import { CareerWallStation } from './CareerWallStation';
import { CredentialsStation } from './CredentialsStation';
import { BlueprintStation } from './BlueprintStation';
import { CommsDockStation } from './CommsDockStation';

export const WorkspaceStations: React.FC = () => {
  return (
    <group>
      <MainDeskStation />
      <ProjectRigStation />
      <BookshelfStation />
      <CareerWallStation />
      <CredentialsStation />
      <BlueprintStation />
      <CommsDockStation />
    </group>
  );
};
