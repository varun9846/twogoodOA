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
//   Text,
// } from "@radix-ui/themes";
// import { useForm, Controller } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import axios from "axios";
// import { useRouter } from "next/navigation";

// const schema = z
//   .object({
//     name: z.string().min(3),
//     email: z
//       .string()
//       .min(1, { message: "Email is required" })
//       .email("Its not valid email"),
//     password: z.string().min(6),
//     confirmPassword: z.string().min(6),
//     role: z.string().default("user"),
//   })
//   .refine((data) => data.password === data.confirmPassword, {
//     message: "Passwords don't match",
//     path: ["confirm"],
//   });

// type FormData = z.infer<typeof schema>;

// const NewUserAdd = () => {
//   const router = useRouter();
//   const [role, setRole] = useState("user");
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

//   // console.log(role)

//   const submitHandler = async (data: FormData) => {
//     const Form = { ...data, role };
//     try {
//       await axios.post("/api/users", Form);
//       router.push("/users");
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   return (
//     <>
//       <Container>
//         <h1 className="mb-5">Add New User</h1>
//         <div className="space-y-3">
//           <form onSubmit={handleSubmit((data) => submitHandler(data))}>
//             <div className="space-y-3">
//               <TextField.Root>
//                 <TextField.Input
//                   placeholder="Name"
//                   type="text"
//                   {...register("name")}
//                   // value={person.name}
//                   // onChange={(event) => setPerson({...person, name: event.target.value}) }
//                 ></TextField.Input>
//               </TextField.Root>
//               {errors.name && (
//                 <Text color="crimson">{errors.name.message}</Text>
//               )}
//               <TextField.Root>
//                 <TextField.Input
//                   placeholder="Email"
//                   type="email"
//                   {...register("email")}
//                   // value={person.email}
//                   // onChange={(event) => setPerson({...person, email: event.target.value}) }
//                 ></TextField.Input>
//               </TextField.Root>
//               {errors.email && (
//                 <Text color="crimson">{errors.email.message}</Text>
//               )}
//               <TextField.Root>
//                 <TextField.Input
//                   placeholder="Password"
//                   type="password"
//                   {...register("password")}
//                   // value={person.password}
//                   // onChange={(event) => setPerson({...person, password: event.target.value}) }
//                 ></TextField.Input>
//               </TextField.Root>
//               {errors.password && (
//                 <Text color="crimson">{errors.password.message}</Text>
//               )}
//               <TextField.Root>
//                 <TextField.Input
//                   placeholder="Confirm Password"
//                   type="password"
//                   {...register("confirmPassword")}
//                   // value={person.confirmPassword}
//                   // onChange={(event) => setPerson({...person, confirmPassword: event.target.value}) }
//                 ></TextField.Input>
//               </TextField.Root>
//               {errors.confirmPassword && (
//                 <Text color="crimson">{errors.confirmPassword.message}</Text>
//               )}
//               {errors.message && <Text color="crimson">{errors.message}</Text>}

//               <Select.Root
//                 defaultValue="user"
//                 value={role}
//                 onValueChange={setRole}
//               >
//                 <Select.Trigger />
//                 <Select.Content>
//                   <Select.Group>
//                     <Select.Label>User Role</Select.Label>
//                     <Select.Item value="user">User</Select.Item>
//                     <Select.Item value="admin">Admin</Select.Item>
//                   </Select.Group>
//                 </Select.Content>
//               </Select.Root>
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

// export default NewUserAdd;
