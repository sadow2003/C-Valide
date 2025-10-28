import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const CreateNewUser=mutation({
    args:{
        name: v.optional(v.string()),
        email:v.string(),
        picture:v.string(),
        
    },
    handler:async (ctx,args) => {
        const userData=await ctx.db.query('users')
        .filter(q=>q.eq(q.field('email'),args.email))
        .collect();

        if(userData?.length==0){
            const  results=await ctx.db.insert('users',{
                name:args.name,
                email:args.email,
                picture:args.picture
            });
            return results;
        }
        return userData[0];
    }
    
})
