import {test ,expect } from '@playwright/test';
import fs from 'fs';
const testdatapath='testdata/newdata.json'
const tddata=JSON.parse(fs.readFileSync(testdatapath),'utf8')
for(const user of testdatapath)
{
    
        console.log(user.username);
    }
    
