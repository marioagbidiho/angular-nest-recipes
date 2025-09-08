import { CreateRecipeDto } from './dto/create-recipe.dto';
import { RecipesService } from './recipes.service';
export declare class RecipesController {
    private readonly service;
    constructor(service: RecipesService);
    getAll(): import("./entities/recipe.entity").Recipe[];
    add(dto: CreateRecipeDto, req: any): import("./entities/recipe.entity").Recipe;
}
