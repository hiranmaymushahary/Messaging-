export default function crudRepository(model){
    return {
        create : async function (data) {
            const newdoc = await model.create(data);
            return newdoc;
            
        },

        getAll : async function (){
            const alldocs = await model.find();
            return alldocs;
        },

        getById : async function (id) {
            const doc = await model.findById(id);
            return doc;    
        },

        delete : async function (id) {
            const doc = await model.findByIdAndDelete(id);
            return doc;
        },

        update : async function (id , data) {
            const updateddoc = await model.findByIdAndUpdate(id , data , {
                new : true
            });
            return updateddoc;
            
        },
        
        deleteMany : async function(modelIds){
            const response = model.deleteMany({
                _id : {
                    $in : modelIds
                }
            });
            return response;
        }
    }
}