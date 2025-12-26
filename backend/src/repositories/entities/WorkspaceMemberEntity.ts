import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn
} from 'typeorm';
import { UserEntity } from './UserEntity';
import { WorkspaceEntity } from './WorkspaceEntity';

export type WorkspaceRole = 'owner' | 'collaborator' | 'viewer';

@Entity({ name: 'workspace_members' })
@Unique(['user_id', 'workspace_id'])
export class WorkspaceMemberEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  user_id!: string;

  @ManyToOne(() => UserEntity, (user) => user.memberships)
  @JoinColumn({ name: 'user_id' })
  user!: UserEntity;

  @Column()
  workspace_id!: string;

  @ManyToOne(() => WorkspaceEntity, (workspace) => workspace.members)
  @JoinColumn({ name: 'workspace_id' })
  workspace!: WorkspaceEntity;

  @Column({ type: 'varchar' })
  role!: WorkspaceRole;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}

