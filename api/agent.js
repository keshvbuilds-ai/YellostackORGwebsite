import {handleAgent} from '../server/agent.mjs';

export default async function handler(req,res){
  req.url='/api/agent';
  await handleAgent(req,res);
}
