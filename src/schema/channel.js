import mongoose from 'mongoose';

const channelSchema = new mongoose.Schema(
    {
        name : {
            type : String,
            required : [true , 'Channel Name is required ']
        },

        workspaceId : {
            type : mongoose.Schema.ObjectId,
            ref : 'Workspace',
            required : [true , 'Workspace is required']
        }
    },
    {timestamps : true}
)

const Channel = mongoose.model('Channel' , channelSchema);

export default Channel;