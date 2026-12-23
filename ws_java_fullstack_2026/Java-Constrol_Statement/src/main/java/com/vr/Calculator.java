package com.vr;

import java.util.Scanner;

public class Calculator {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.println("Enter first num:");
        int num1 = sc.nextInt();

        System.out.println("Enter operator (+ , - , * , /) : ");
        char operator = sc.next().charAt(0);

        System.out.println("Enter second num:");
        int num2 = sc.nextInt();

        switch (operator){
            case '+' :
                System.out.println("Result : "+ (num1+num2));
                break;
            case '-' :
                System.out.println("Result: "+ (num1-num2));
                break;
            case '*' :
                System.out.println("Result: "+ (num1*num2));
            case '/' :
                if(num2 != 0){
                    System.out.println("Result: "+ (num1/num2));
                }else {
                    System.out.println("Can't divide by zero!");
                }
                break;

            default:
                System.out.println("Invalid Operator");
        }
        sc.close();
    }
}
