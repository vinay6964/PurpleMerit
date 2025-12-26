import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm';
import { UserEntity } from './UserEntity';
import { ProjectEntity } from './ProjectEntity';
import { WorkspaceMemberEntity } from './WorkspaceMemberEntity';
import { InviteEntity } from './InviteEntity';

@Entity({ name: 'workspaces' })
export class WorkspaceEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column()
  owner_id!: string;

  @ManyToOne(() => UserEntity, (user) => user.owned_workspaces)
  @JoinColumn({ name: 'owner_id' })
  owner!: UserEntity;

  @OneToMany(() => ProjectEntity, (project) => project.workspace)
  projects!: ProjectEntity[];

  @OneToMany(() => WorkspaceMemberEntity, (member) => member.workspace)
  members!: WorkspaceMemberEntity[];

  @OneToMany(() => InviteEntity, (invite) => invite.workspace)
  invites!: InviteEntity[];

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}

