// // @ts-nocheck
// "use client";
// import React, { useState } from "react";
// import {
//   Button,
//   Container,
//   Flex,
//   RadioGroup,
//   Select,
//   TextField,
//   TextArea,
//   Text,
// } from "@radix-ui/themes";
// import { useForm, Controller } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import axios from "axios";
// import { useRouter } from "next/navigation";

// const schema = z.object({
//   vlanName: z.string().min(3),
//   vlanId: z.string().min(1, { message: "Vlan ID is required" }),
//   description: z.string(),
// });

// type FormData = z.infer<typeof schema>;

// const NewVlanAdd = () => {
//   const router = useRouter();
//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isValid },
//   } = useForm<FormData>({ resolver: zodResolver(schema) });

//   // console.log(errors.confirm)
//   // handleSubmit(data => console.log(data))

//   // const [person, setPerson] = useState({
//   //   name: '',
//   //   email: '',
//   //   password: '',
//   //   confirmPassword: '',
//   //   role: 'user'
//   // })

//   const submitHandler = async (data: FormData) => {
//     const Form = { data };
//     console.log(Form);
//     try {
//       await axios.post("/api/vlans", data);
//       router.push("/vlans");
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   return (
//     <>
//       <Container>
//         <h1 className="mb-5">Add New Vlan</h1>
//         <div className="space-y-3">
//           <form onSubmit={handleSubmit((data) => submitHandler(data))}>
//             <div className="space-y-3">
//               <TextField.Root>
//                 <TextField.Input
//                   placeholder="vlan Name"
//                   type="text"
//                   {...register("vlanName")}
//                   // value={person.name}
//                   // onChange={(event) => setPerson({...person, name: event.target.value}) }
//                 ></TextField.Input>
//               </TextField.Root>
//               {errors.vlanName && (
//                 <Text color="crimson">{errors.vlanName.message}</Text>
//               )}
//               <TextField.Root>
//                 <TextField.Input
//                   placeholder="Vlan Id"
//                   type="number"
//                   {...register("vlanId")}
//                   // value={person.email}
//                   // onChange={(event) => setPerson({...person, email: event.target.value}) }
//                 ></TextField.Input>
//               </TextField.Root>
//               {errors.vlanId && (
//                 <Text color="crimson">{errors.vlanId.message}</Text>
//               )}

//               <TextArea
//                 placeholder="Description"
//                 type="text-area"
//                 {...register("description")}
//                 // value={person.email}
//                 // onChange={(event) => setPerson({...person, email: event.target.value}) }
//               />

//               {errors.description && (
//                 <Text color="crimson">{errors.description.message}</Text>
//               )}

//               {errors.message && <Text color="crimson">{errors.message}</Text>}

//               <div className="mt-5">
//                 {/* <Text className='mt-5'>Select user role</Text> */}
//               </div>

//               {/* <RadioGroup.Root defaultValue="user" 

// value={role}
// onValueChange={(event) => setRole(event) }
// >
//   <Flex gap="2" direction="column">
//     <Text as="label" size="2" >
//       <Flex gap="2">
//         <RadioGroup.Item value="user" /> User
//       </Flex>
//     </Text>
//     <Text as="label" size="2">
//       <Flex gap="2">
//         <RadioGroup.Item value="admin" /> Admin
//       </Flex>
//     </Text>
   
//   </Flex>
// </RadioGroup.Root> */}
//             </div>
//             <Button disabled={!isValid}>Submit</Button>
//           </form>
//         </div>
//       </Container>
//     </>
//   );
// };

// export default NewVlanAdd;
