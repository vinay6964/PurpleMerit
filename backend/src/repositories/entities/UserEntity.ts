import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm';
import { WorkspaceMemberEntity } from './WorkspaceMemberEntity';
import { WorkspaceEntity } from './WorkspaceEntity';
import { ProjectEntity } from './ProjectEntity';
import { JobEntity } from './JobEntity';

@Entity({ name: 'users' })
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password_hash!: string;

  @Column()
  display_name!: string;

  @Column({ default: true })
  is_active!: boolean;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  @OneToMany(() => WorkspaceMemberEntity, (membership) => membership.user)
  memberships!: WorkspaceMemberEntity[];

  @OneToMany(() => WorkspaceEntity, (workspace) => workspace.owner)
  owned_workspaces!: WorkspaceEntity[];

  @OneToMany(() => ProjectEntity, (project) => project.owner)
  owned_projects!: ProjectEntity[];

  @OneToMany(() => JobEntity, (job) => job.requester)
  jobs!: JobEntity[];
}

