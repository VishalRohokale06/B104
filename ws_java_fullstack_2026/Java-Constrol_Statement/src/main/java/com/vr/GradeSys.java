package com.vr;

import java.util.Scanner;

public class GradeSys {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.println("Enter your marks");
        int marks = sc.nextInt();

        if(marks>=0 && marks<=100){
            if(marks>=95){
                System.out.println("Grade : A+");
            } else if (marks>=80) {
                System.out.println("Grade : A");
            } else if (marks >= 70) {
                System.out.println("Grade : B");
            } else if (marks >= 60) {
                System.out.println("Grade : C");
            } else if (marks >= 45) {
                System.out.println("Grade : D");
            } else if (marks >= 35) {
                System.out.println("Grade : P");
            }else {
                System.out.println("Grade : F");
            }
        }else {
            System.out.println("Please enter valid marks");
        }
    }
}
