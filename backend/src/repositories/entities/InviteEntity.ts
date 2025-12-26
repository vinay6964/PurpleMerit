import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm';
import { WorkspaceEntity } from './WorkspaceEntity';
import { WorkspaceRole } from './WorkspaceMemberEntity';

export type InviteStatus = 'pending' | 'accepted' | 'expired';

@Entity({ name: 'workspace_invites' })
export class InviteEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  workspace_id!: string;

  @ManyToOne(() => WorkspaceEntity, (workspace) => workspace.invites)
  @JoinColumn({ name: 'workspace_id' })
  workspace!: WorkspaceEntity;

  @Column()
  email!: string;

  @Column()
  token!: string;

  @Column({ type: 'varchar' })
  role!: WorkspaceRole;

  @Column({ type: 'varchar', default: 'pending' })
  status!: InviteStatus;

  @Column()
  expires_at!: Date;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}

