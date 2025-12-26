import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm';
import { WorkspaceEntity } from './WorkspaceEntity';
import { UserEntity } from './UserEntity';

@Entity({ name: 'projects' })
@Index('projects_workspace_id_idx', ['workspace_id'])
export class ProjectEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column({ nullable: true })
  description?: string;

  @Column()
  workspace_id!: string;

  @ManyToOne(() => WorkspaceEntity, (workspace) => workspace.projects)
  @JoinColumn({ name: 'workspace_id' })
  workspace!: WorkspaceEntity;

  @Column()
  owner_id!: string;

  @ManyToOne(() => UserEntity, (user) => user.owned_projects)
  @JoinColumn({ name: 'owner_id' })
  owner!: UserEntity;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}

