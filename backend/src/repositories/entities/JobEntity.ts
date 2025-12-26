import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn
} from 'typeorm';
import { ProjectEntity } from './ProjectEntity';
import { UserEntity } from './UserEntity';

export type JobStatus = 'pending' | 'running' | 'completed' | 'failed';

@Entity({ name: 'jobs' })
@Unique(['request_id'])
export class JobEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  request_id!: string;

  @Column()
  project_id!: string;

  @ManyToOne(() => ProjectEntity)
  @JoinColumn({ name: 'project_id' })
  project!: ProjectEntity;

  @Column()
  requester_id!: string;

  @ManyToOne(() => UserEntity, (user) => user.jobs)
  @JoinColumn({ name: 'requester_id' })
  requester!: UserEntity;

  @Column({ type: 'varchar', default: 'pending' })
  status!: JobStatus;

  @Column({ type: 'text', nullable: true })
  payload?: string;

  @Column({ type: 'text', nullable: true })
  result?: string;

  @Column({ type: 'text', nullable: true })
  error_reason?: string;

  @Column({ type: 'int', default: 0 })
  retry_count!: number;

  @Index('jobs_created_at_idx')
  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}

