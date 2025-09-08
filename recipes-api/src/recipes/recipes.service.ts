import { Injectable } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { Recipe } from './entities/recipe.entity';

@Injectable()
export class RecipesService {
  private recipes: Recipe[] = [
    { id: uuid(), title: 'Pâtes à l\'ail', description: 'Simple et rapide', author: 'seed|public' },
  ];

  findAll(): Recipe[] {
    return this.recipes;
  }

  create(dto: CreateRecipeDto, authorSub: string): Recipe {
    const recipe: Recipe = { id: uuid(), author: authorSub, ...dto };
    this.recipes.unshift(recipe);
    return recipe;
  }
}
