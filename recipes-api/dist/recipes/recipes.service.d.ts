import { CreateRecipeDto } from './dto/create-recipe.dto';
import { Recipe } from './entities/recipe.entity';
export declare class RecipesService {
    private recipes;
    findAll(): Recipe[];
    create(dto: CreateRecipeDto, authorSub: string): Recipe;
}
