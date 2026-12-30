import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto.js';
import { UpdatePostDto } from './dto/update-post.dto.js';
import { dummyPosts } from './posts.data.js';
import { v4 } from 'uuid';
import { Post } from './entities/post.entity.js';

@Injectable()
export class PostsService {
  private posts = dummyPosts;
  create(createPostDto: CreatePostDto) {
    const { name, text } = createPostDto;
    const created = { id: v4(), name: name, text: text };
    this.posts.push(created);

    return '생성됨';
  }

  findAll() {
    return this.posts;
  }

  findOne(id: number) {
    return this.posts.find((v) => v.id == id);
  }

  update(id: number, updatePostDto: UpdatePostDto) {
    const index = this.posts.findIndex((v) => v.id === id);
    if (index === -1) {
      throw new NotFoundException(`Post #${id} not found`);
    }

    const updated: Post = {
      ...this.posts[index],
      ...updatePostDto,
      id: this.posts[index].id, // 기존 ID 유지
    };

    this.posts[index] = updated;
    return updated;
  }

  remove(id: number): { deleted: boolean; id: number } {
    const index = this.posts.findIndex((v) => v.id == id);
    if (index == -1) {
      throw new NotFoundException(`Post #${id} not found`);
    }
    this.posts.splice(index, 1);
    return { deleted: true, id };
  }
}
