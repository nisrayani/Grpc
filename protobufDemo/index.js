const protobuf = require('protobufjs');


protobuf.load("note.proto").then(root => {
    const Person = root.lookupType("Person");
    const person ={name:"Nishu", age:21};
    const buffer = Person.encode(person).finish();
    require('fs').writeFileSync('person.bin', buffer);
    const deserializedPerson = Person.decode(buffer);
    console.log("Deserialized Person:", deserializedPerson);
}).catch(err => {
    console.error("Error loading proto file:", err);
});