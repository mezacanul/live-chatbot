import blueGradient from "@/style/blueGradient";
import { Box, Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";

export default function CustomLayout({ number, title, text, img, children }) {
    return (
        <>
            <Box py={"2rem"} bg={"black"}>
                <HStack w={"80%"} mx={"auto"}>
                    <VStack
                        w={"35%"}
                        textAlign={"center"}
                        position={"relative"}
                    >
                        <Heading
                            position={"absolute"}
                            top={"-5rem"}
                            left={"-2rem"}
                            fontWeight={"700"}
                        >
                            {number}
                        </Heading>
                        <Heading letterSpacing={"0.5rem"} mb={"1rem"}>
                            {title}
                        </Heading>
                        <Text w={"70%"}>{text}</Text>
                    </VStack>

                    <Image
                        mb={"-2rem"}
                        objectFit={"contain"}
                        maxH={"40rem"}
                        w={"65%"}
                        src={img}
                    />
                </HStack>
            </Box>

            <Box {...blueGradient}>
                <HStack w={"90%"} justify={"space-between"} py={"5rem"} mx={"auto"}>
                    {children}
                </HStack>
            </Box>
        </>
    );
}
